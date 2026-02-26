const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
    ...options,
  });
  const data = await res.json();
  if (!data.success) {
    if (res.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      window.location.href = "/login";
    }
    throw new Error(data.error || "API request failed");
  }
  return data.data;
}

async function uploadFile(endpoint: string, file: File, fieldName: string) {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  const formData = new FormData();
  formData.append(fieldName, file);
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || "Upload failed");
  return data.data;
}

export const api = {
  login: (email: string, password: string) => request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  logout: () => request("/auth/logout", { method: "POST" }),
  getDashboard: () => request("/dashboard/stats"),
  getPrograms: (params?: string) => request(`/programs${params ? `?${params}` : ""}`),
  getProgram: (id: string) => request(`/programs/${id}`),
  createProgram: (data: any) => request("/programs", { method: "POST", body: JSON.stringify(data) }),
  updateProgram: (id: string, data: any) => request(`/programs/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  updateProgramExercises: (id: string, data: any) => request(`/programs/${id}/exercises`, { method: "PUT", body: JSON.stringify(data) }),
  publishProgram: (id: string, status: string) => request(`/programs/${id}/publish`, { method: "PATCH", body: JSON.stringify({ status }) }),
  deleteProgram: (id: string) => request(`/programs/${id}`, { method: "DELETE" }),
  getExercises: (params?: string) => request(`/exercises${params ? `?${params}` : ""}`),
  getExercise: (id: string) => request(`/exercises/${id}`),
  createExercise: (data: any) => request("/exercises", { method: "POST", body: JSON.stringify(data) }),
  updateExercise: (id: string, data: any) => request(`/exercises/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteExercise: (id: string) => request(`/exercises/${id}`, { method: "DELETE" }),
  getCategories: () => request("/education/categories/admin"),
  getCategory: (id: string) => request(`/education/categories/${id}`),
  createCategory: (data: any) => request("/education/categories", { method: "POST", body: JSON.stringify(data) }),
  updateCategory: (id: string, data: any) => request(`/education/categories/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCategory: (id: string) => request(`/education/categories/${id}`, { method: "DELETE" }),
  createEducationVideo: (data: any) => request("/education/videos", { method: "POST", body: JSON.stringify(data) }),
  updateEducationVideo: (id: string, data: any) => request(`/education/videos/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  publishEducationVideo: (id: string, status: string) => request(`/education/videos/${id}/publish`, { method: "PATCH", body: JSON.stringify({ status }) }),
  deleteEducationVideo: (id: string) => request(`/education/videos/${id}`, { method: "DELETE" }),
  getPatients: (params?: string) => request(`/patients${params ? `?${params}` : ""}`),
  getPatient: (id: string) => request(`/patients/${id}`),
  createPatient: (data: any) => request("/patients", { method: "POST", body: JSON.stringify(data) }),
  updatePatient: (id: string, data: any) => request(`/patients/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  assignProgram: (patientId: string, programId: string) => request(`/patients/${patientId}/assign-program`, { method: "POST", body: JSON.stringify({ programId }) }),
  dischargePatient: (id: string) => request(`/patients/${id}/discharge`, { method: "PATCH" }),
  uploadVideo: (file: File) => uploadFile("/upload/video", file, "video"),
  uploadThumbnail: (file: File) => uploadFile("/upload/thumbnail", file, "thumbnail"),
};
