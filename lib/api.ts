import type {
  Portfolio,
  PortfolioPayload,
  Product,
  ProductPayload,
} from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const AUTH_ACCESS_KEY = "apxcore_access";
export const AUTH_REFRESH_KEY = "apxcore_refresh";

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
  auth?: boolean;
};

async function parseError(response: Response) {
  try {
    const data = (await response.json()) as Record<string, unknown>;
    if (typeof data.detail === "string") {
      return data.detail;
    }
    const firstKey = Object.keys(data)[0];
    const firstValue = firstKey ? data[firstKey] : null;
    if (Array.isArray(firstValue) && typeof firstValue[0] === "string") {
      return firstValue[0];
    }
    if (typeof firstValue === "string") {
      return firstValue;
    }
  } catch {
    // Fall through to the generic message.
  }
  return "Request failed. Please try again.";
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const token =
    options.token ??
    (options.auth && typeof window !== "undefined"
      ? localStorage.getItem(AUTH_ACCESS_KEY)
      : null);

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return (await response.json()) as T;
}

export function getPublicProducts() {
  return apiRequest<Product[]>("/api/public/products/");
}

export function getPublicPortfolio(slug: string) {
  return apiRequest<Portfolio>(`/api/public/portfolios/${slug}/`);
}

export async function loginAdmin(username: string, password: string) {
  return apiRequest<{ access: string; refresh: string }>("/api/auth/login/", {
    method: "POST",
    body: { username, password },
  });
}

export function getAdminMe() {
  return apiRequest<{ username: string }>("/api/auth/me/", { auth: true });
}

export function getAdminProducts(adminOnly?: boolean) {
  const query =
    adminOnly === undefined ? "" : `?admin_only=${adminOnly ? "true" : "false"}`;
  return apiRequest<Product[]>(`/api/admin/products/${query}`, { auth: true });
}

export function createAdminProduct(payload: ProductPayload) {
  return apiRequest<Product>("/api/admin/products/", {
    method: "POST",
    body: payload,
    auth: true,
  });
}

export function updateAdminProduct(id: number, payload: ProductPayload) {
  return apiRequest<Product>(`/api/admin/products/${id}/`, {
    method: "PATCH",
    body: payload,
    auth: true,
  });
}

export function deleteAdminProduct(id: number) {
  return apiRequest<void>(`/api/admin/products/${id}/`, {
    method: "DELETE",
    auth: true,
  });
}

export function getAdminPortfolios() {
  return apiRequest<Portfolio[]>("/api/admin/portfolios/", { auth: true });
}

export function updateAdminPortfolio(id: number, payload: PortfolioPayload) {
  return apiRequest<Portfolio>(`/api/admin/portfolios/${id}/`, {
    method: "PATCH",
    body: payload,
    auth: true,
  });
}

export function storeAuthTokens(access: string, refresh: string) {
  localStorage.setItem(AUTH_ACCESS_KEY, access);
  localStorage.setItem(AUTH_REFRESH_KEY, refresh);
}

export function clearAuthTokens() {
  localStorage.removeItem(AUTH_ACCESS_KEY);
  localStorage.removeItem(AUTH_REFRESH_KEY);
}

export function getStoredAccessToken() {
  return localStorage.getItem(AUTH_ACCESS_KEY);
}
