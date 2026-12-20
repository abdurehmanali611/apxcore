import { execFile } from "node:child_process";
import { lookup } from "node:dns/promises";
import { existsSync, rmSync } from "node:fs";
import { isIP } from "node:net";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import type { Browser } from "playwright-core";

const execFileAsync = promisify(execFile);

function isPrivateAddress(address: string) {
  const ip = address.toLowerCase();
  const mapped = ip.startsWith("::ffff:") ? ip.slice(7) : ip;

  if (
    mapped === "::1" ||
    mapped === "0.0.0.0" ||
    mapped.startsWith("127.") ||
    mapped.startsWith("10.") ||
    mapped.startsWith("192.168.") ||
    mapped.startsWith("169.254.") ||
    mapped.startsWith("fc") ||
    mapped.startsWith("fd") ||
    mapped.startsWith("fe80:")
  ) {
    return true;
  }

  const parts = mapped.split(".").map(Number);
  if (parts.length === 4 && parts.every((part) => Number.isInteger(part))) {
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) {
      return true;
    }
    if (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) {
      return true;
    }
  }

  return false;
}

export function parsePublicHttpUrl(value: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Enter a valid project link.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Enter a public http or https link.");
  }
  if (url.username || url.password) {
    throw new Error("Enter a public http or https link.");
  }

  return url;
}

export async function assertPublicHost(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local")
  ) {
    throw new Error("That link is not a public page.");
  }

  if (isIP(host)) {
    if (isPrivateAddress(host)) {
      throw new Error("That link is not a public page.");
    }
    return;
  }

  const records = await lookup(host, { all: true });
  if (!records.length || records.some((record) => isPrivateAddress(record.address))) {
    throw new Error("That link is not a public page.");
  }
}

function launchEnvironment() {
  const env: Record<string, string> = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (value !== undefined) {
      env[key] = value;
    }
  }
  return env;
}

function addLibraryDirectory(directory: string) {
  const current = process.env.LD_LIBRARY_PATH?.split(":").filter(Boolean) ?? [];
  if (!current.includes(directory)) {
    process.env.LD_LIBRARY_PATH = [directory, ...current].join(":");
  }
}

async function prepareServerlessLibraries() {
  if (process.platform !== "linux" || process.env.VERCEL) {
    return;
  }

  const { inflate, setupLambdaEnvironment } = await import("@sparticuz/chromium");
  const require = createRequire(join(process.cwd(), "package.json"));
  const packageEntry = require.resolve("@sparticuz/chromium");
  const archiveCandidates = [
    join(dirname(packageEntry), "..", "bin", "al2023.tar.br"),
    join(process.cwd(), "node_modules", "@sparticuz", "chromium", "bin", "al2023.tar.br"),
  ];
  const archive = archiveCandidates.find((candidate) => existsSync(candidate));
  if (!archive) {
    throw new Error("Could not start the page capture browser.");
  }

  const extractedRoot = join(tmpdir(), "al2023");
  const libraryPath = join(extractedRoot, "lib");
  if (!existsSync(join(libraryPath, "libnss3.so"))) {
    rmSync(extractedRoot, { recursive: true, force: true });
    await inflate(archive);
  }
  if (!existsSync(join(libraryPath, "libnss3.so"))) {
    throw new Error("Could not start the page capture browser.");
  }

  setupLambdaEnvironment(libraryPath);
  for (const directory of [
    "/usr/lib/x86_64-linux-gnu",
    "/lib/x86_64-linux-gnu",
    "/usr/lib64",
    "/usr/lib",
    "/lib",
  ]) {
    if (existsSync(join(directory, "libsqlite3.so.0"))) {
      addLibraryDirectory(directory);
    }
  }
}

async function launchServerlessBrowser(): Promise<Browser> {
  const [{ default: serverlessChromium }, { chromium }] = await Promise.all([
    import("@sparticuz/chromium"),
    import("playwright-core"),
  ]);
  await prepareServerlessLibraries();
  const executablePath = await serverlessChromium.executablePath();
  if (!executablePath) {
    throw new Error("Could not start the page capture browser.");
  }

  const env = launchEnvironment();
  if (!process.env.VERCEL) {
    try {
      await execFileAsync(executablePath, ["--version"], {
        env: process.env,
        timeout: 10000,
      });
    } catch (error) {
      const stderr =
        error && typeof error === "object" && "stderr" in error
          ? String(error.stderr)
          : "";
      const stdout =
        error && typeof error === "object" && "stdout" in error
          ? String(error.stdout)
          : "";
      const detail = `${stderr}\n${stdout}`
        .split("\n")
        .map((line) => line.trim())
        .find(Boolean);
      throw new Error(detail || "Could not start the page capture browser.");
    }
  }

  return chromium.launch({
    args: [...serverlessChromium.args, "--disable-dev-shm-usage"],
    executablePath,
    chromiumSandbox: false,
    env,
  });
}

async function launchCaptureBrowser(): Promise<Browser> {
  if (process.env.VERCEL) {
    return launchServerlessBrowser();
  }

  const { chromium } = await import("playwright");
  const executablePath = chromium.executablePath();
  if (executablePath && existsSync(executablePath)) {
    return chromium.launch({ headless: true });
  }

  if (process.platform === "linux") {
    return launchServerlessBrowser();
  }

  throw new Error("Could not start the page capture browser.");
}

export async function capturePageScreenshot(rawUrl: string) {
  const url = parsePublicHttpUrl(rawUrl);
  await assertPublicHost(url.hostname);

  const browser = await launchCaptureBrowser();
  const checkedHosts = new Map<string, Promise<void>>();

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });

    await page.route("**/*", async (route) => {
      const requestUrl = route.request().url();
      if (
        requestUrl.startsWith("data:") ||
        requestUrl.startsWith("blob:") ||
        requestUrl.startsWith("about:")
      ) {
        await route.continue();
        return;
      }

      try {
        const next = parsePublicHttpUrl(requestUrl);
        const pending =
          checkedHosts.get(next.hostname) ?? assertPublicHost(next.hostname);
        checkedHosts.set(next.hostname, pending);
        await pending;
        await route.continue();
      } catch {
        await route.abort();
      }
    });

    await page.goto(url.toString(), {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return await page.screenshot({ type: "png", fullPage: false });
  } finally {
    await browser.close();
  }
}
