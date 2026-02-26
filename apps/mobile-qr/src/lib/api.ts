const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || "Request failed");
  return data.data;
}

export const api = {
  validateCode: (patientCode: string) =>
    request<{ valid: boolean; patientName: string; surgeryType: string }>(
      "/sessions/validate-code",
      { method: "POST", body: JSON.stringify({ patientCode }) }
    ),

  linkSession: (sessionToken: string, patientCode: string) =>
    request("/sessions/link", {
      method: "POST",
      body: JSON.stringify({ sessionToken, patientCode }),
    }),
};
