const baseUrl = (process.env.BACKEND_API_URL || "http://localhost:3000").replace(/\/$/, "");

export async function backendRequest(path: string, init?: RequestInit) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || "Backend request failed") as Error & { status?: number };
    error.status = response.status;
    throw error;
  }
  return payload;
}

export function backendError(error: unknown) {
  const value = error as Error & { status?: number };
  return { message: value.message || "Không thể kết nối hệ thống.", status: value.status || 502 };
}
