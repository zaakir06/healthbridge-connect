/**
 * Centralized API client.
 * Base URL comes from VITE_API_URL. No secrets live here — auth tokens are
 * supplied at runtime by your auth layer via setAuthToken().
 * Nothing in this UI is wired to it yet: pages currently render sample data
 * from src/mocks/sample-data.ts. Replace those imports with calls below.
 */
const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";

let authToken: string | null = null;
export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export class ApiError extends Error {
  constructor(public status: number, message: string, public body?: unknown) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE_URL) throw new ApiError(0, "VITE_API_URL is not configured");
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...init.headers,
    },
  });
  const text = await res.text();
  const body = text ? JSON.parse(text) : undefined;
  if (!res.ok) throw new ApiError(res.status, body?.message ?? res.statusText, body);
  return body as T;
}

export const api = {
  get: <T>(p: string) => request<T>(p),
  post: <T>(p: string, data?: unknown) => request<T>(p, { method: "POST", body: JSON.stringify(data) }),
  put: <T>(p: string, data?: unknown) => request<T>(p, { method: "PUT", body: JSON.stringify(data) }),
  patch: <T>(p: string, data?: unknown) => request<T>(p, { method: "PATCH", body: JSON.stringify(data) }),
  delete: <T>(p: string) => request<T>(p, { method: "DELETE" }),
};

/** Endpoint map — adjust paths to match your backend. */
export const endpoints = {
  auth: { login: "/auth/login", register: "/auth/register", me: "/auth/me" },
  doctors: { list: "/doctors", detail: (id: string) => `/doctors/${id}`, slots: (id: string) => `/doctors/${id}/slots` },
  appointments: { list: "/appointments", create: "/appointments", detail: (id: string) => `/appointments/${id}` },
  prescriptions: { list: "/prescriptions", create: "/prescriptions" },
  notifications: { list: "/notifications" },
  admin: {
    approvals: "/admin/doctor-approvals",
    users: "/admin/users",
    appointments: "/admin/appointments",
    commission: "/admin/settings/commission",
    branding: "/admin/settings/branding",
  },
};
