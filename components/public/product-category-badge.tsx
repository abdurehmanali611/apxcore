"use client";

import { useEffect, useRef, useState } from "react";

import { getCategoryStyle } from "@/lib/category-style";
import { cn } from "@/lib/utils";

type BadgeTone = {
  background: string;
  color: string;
  borderColor: string;
};

type Rgb = {
  red: number;
  green: number;
  blue: number;
};

function luminance(red: number, green: number, blue: number) {
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
}

function toneFromRgb(red: number, green: number, blue: number): BadgeTone {
  let shade = 1;
  let nextRed = red;
  let nextGreen = green;
  let nextBlue = blue;

  while (luminance(nextRed, nextGreen, nextBlue) > 0.42 && shade > 0.36) {
    shade -= 0.06;
    nextRed = Math.round(red * shade);
    nextGreen = Math.round(green * shade);
    nextBlue = Math.round(blue * shade);
  }

  const lightText = luminance(nextRed, nextGreen, nextBlue) <= 0.55;

  return {
    background: `rgb(${nextRed} ${nextGreen} ${nextBlue})`,
    color: lightText ? "#ffffff" : "#0f172a",
    borderColor: lightText ? "rgba(255, 255, 255, 0.42)" : "rgba(15, 23, 42, 0.16)",
  };
}

function averagePixels(pixels: Uint8ClampedArray): Rgb | null {
  let red = 0;
  let green = 0;
  let blue = 0;
  let count = 0;

  for (let index = 0; index < pixels.length; index += 4) {
    if (pixels[index + 3] < 24) {
      continue;
    }
    red += pixels[index];
    green += pixels[index + 1];
    blue += pixels[index + 2];
    count += 1;
  }

  if (!count) {
    return null;
  }

  return {
    red: Math.round(red / count),
    green: Math.round(green / count),
    blue: Math.round(blue / count),
  };
}

function sampleImageTone(image: HTMLImageElement): BadgeTone | null {
  const rect = image.getBoundingClientRect();
  if (!rect.width || !rect.height || !image.naturalWidth || !image.naturalHeight) {
    return null;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 28;
  canvas.height = 18;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    return null;
  }

  try {
    const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const visibleWidth = rect.width / scale;
    const visibleHeight = rect.height / scale;
    const sourceX = Math.max(0, (image.naturalWidth - visibleWidth) / 2);
    const sourceY = Math.max(0, (image.naturalHeight - visibleHeight) / 2);
    const patchWidth = Math.min(visibleWidth * 0.34, visibleWidth);
    const patchHeight = Math.min(visibleHeight * 0.24, visibleHeight);

    context.drawImage(
      image,
      sourceX,
      sourceY,
      patchWidth,
      patchHeight,
      0,
      0,
      canvas.width,
      canvas.height,
    );

    const sampled = averagePixels(context.getImageData(0, 0, canvas.width, canvas.height).data);
    return sampled ? toneFromRgb(sampled.red, sampled.green, sampled.blue) : null;
  } catch {
    return null;
  }
}

function splitGradientParts(value: string) {
  const parts: string[] = [];
  let depth = 0;
  let current = "";

  for (const char of value) {
    if (char === "(") {
      depth += 1;
    } else if (char === ")") {
      depth -= 1;
    }

    if (char === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  if (current.trim()) {
    parts.push(current.trim());
  }

  return parts;
}

function stripStopPosition(value: string) {
  let depth = 0;

  for (let index = value.length - 1; index >= 0; index -= 1) {
    const char = value[index];
    if (char === ")") {
      depth += 1;
    } else if (char === "(") {
      depth -= 1;
    } else if (depth === 0 && char === " ") {
      const tail = value.slice(index + 1);
      if (/^-?[\d.]+(%|px)?$/.test(tail)) {
        return value.slice(0, index).trim();
      }
      break;
    }
  }

  return value.trim();
}

function firstGradientColor(backgroundImage: string) {
  const start = backgroundImage.indexOf("linear-gradient(");
  if (start < 0) {
    return null;
  }

  let depth = 0;
  let end = backgroundImage.length;
  for (let index = start + "linear-gradient(".length; index < backgroundImage.length; index += 1) {
    const char = backgroundImage[index];
    if (char === "(") {
      depth += 1;
    } else if (char === ")") {
      if (depth === 0) {
        end = index;
        break;
      }
      depth -= 1;
    }
  }

  const parts = splitGradientParts(backgroundImage.slice(start + "linear-gradient(".length, end));
  const first = parts[0] ?? "";
  const color = /^(to\s|[\d.]+(deg|grad|rad|turn)\b)/i.test(first) ? parts[1] : first;
  return color ? stripStopPosition(color) : null;
}

function cssColorToRgb(color: string): Rgb | null {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    return null;
  }

  context.fillStyle = "#010203";
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  if (alpha < 24) {
    return null;
  }

  return { red, green, blue };
}

function sampleGradientTone(element: HTMLElement): BadgeTone | null {
  const color = firstGradientColor(getComputedStyle(element).backgroundImage);
  if (!color) {
    return null;
  }

  const rgb = cssColorToRgb(color);
  return rgb ? toneFromRgb(rgb.red, rgb.green, rgb.blue) : null;
}

function sampleVisualTone(frame: HTMLElement, fromImage: boolean) {
  if (fromImage) {
    const image = frame.querySelector<HTMLImageElement>("img[data-product-image]");
    return image ? sampleImageTone(image) : null;
  }

  const gradient = frame.querySelector<HTMLElement>("[data-product-gradient]");
  return gradient ? sampleGradientTone(gradient) : null;
}

export function ProductCategoryBadge({
  category,
  fromImage,
}: {
  category: string;
  fromImage: boolean;
}) {
  const style = getCategoryStyle(category);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const [tone, setTone] = useState<BadgeTone | null>(null);

  useEffect(() => {
    const frame = badgeRef.current?.closest("[data-product-visual]");
    if (!(frame instanceof HTMLElement)) {
      return;
    }

    let cancelled = false;
    const applyTone = () => {
      if (!cancelled) {
        setTone(sampleVisualTone(frame, fromImage));
      }
    };

    const image = fromImage
      ? frame.querySelector<HTMLImageElement>("img[data-product-image]")
      : null;

    const schedule = () => {
      const frameId = requestAnimationFrame(applyTone);
      return frameId;
    };

    let frameId = 0;
    const onResize = () => {
      cancelAnimationFrame(frameId);
      frameId = schedule();
    };

    window.addEventListener("resize", onResize);

    if (image && !(image.complete && image.naturalWidth > 0)) {
      image.addEventListener("load", applyTone);
      return () => {
        cancelled = true;
        cancelAnimationFrame(frameId);
        window.removeEventListener("resize", onResize);
        image.removeEventListener("load", applyTone);
      };
    }

    frameId = schedule();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, [category, fromImage]);

  return (
    <span
      ref={badgeRef}
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold shadow-[0_8px_20px_rgba(15,23,42,0.16)] ring-1",
        tone ? "ring-transparent" : style.badge,
      )}
      style={
        tone
          ? {
              backgroundColor: tone.background,
              color: tone.color,
              boxShadow: `0 0 0 1px ${tone.borderColor}, 0 8px 20px rgba(15, 23, 42, 0.16)`,
            }
          : undefined
      }
    >
      {category}
    </span>
  );
}
