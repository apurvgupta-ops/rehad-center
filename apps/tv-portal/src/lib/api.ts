const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || "API request failed");
  return data.data;
}

export const api = {
  createSession: () => request<{ sessionId: string; sessionToken: string; qrPayload: string }>("/sessions/create", { method: "POST" }),
  getSession: (token: string) => request(`/sessions/${token}`),
  endSession: (token: string) => request(`/sessions/${token}/end`, { method: "POST" }),
  heartbeat: (token: string) => request(`/sessions/${token}/heartbeat`, { method: "POST" }),
  getPrograms: (condition?: string) => request(`/programs${condition ? `?condition=${condition}&status=published` : "?status=published"}`),
  getProgram: (id: string) => request(`/programs/${id}`),
  getEducationCategories: () => request("/education/categories"),
};
