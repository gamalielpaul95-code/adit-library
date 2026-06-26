const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

export function fileUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  return `${API_ORIGIN}${path}`;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("adit_token");
}

export function setToken(token: string) {
  localStorage.setItem("adit_token", token);
}

export function clearToken() {
  localStorage.removeItem("adit_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    let message = `Hitilafu (${res.status})`;
    try {
      const body = await res.json();
      message = body.message || message;
    } catch {
      /* ignore */
    }
    throw new ApiError(Array.isArray(message) ? message.join(", ") : message, res.status);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "PUT", body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};

// ---------- Types ----------
export type ApiUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "registered_user" | "librarian" | "guest";
  avatarUrl: string | null;
  isVerified: boolean;
  createdAt: string;
};

export type ApiCategory = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  documentCount: number;
};

export type ApiDocument = {
  id: number;
  catalogNo: string;
  title: string;
  author: string | null;
  language: string;
  publisher: string | null;
  year: number | null;
  pages: number;
  downloadCount: number;
  description: string | null;
  tags: string | null;
  category: string | null;
  categoryId: number | null;
  createdAt: string;
  filePath?: string | null;
  coverPath?: string | null;
};

export type SearchResult = {
  items: ApiDocument[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// ---------- Auth ----------
export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<{ accessToken: string; user: ApiUser }>("/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post<{ accessToken: string; user: ApiUser }>("/auth/login", data),
  google: (data: { idToken: string; email?: string; name?: string; googleId?: string; avatarUrl?: string }) =>
    api.post<{ accessToken: string; user: ApiUser }>("/auth/google", data),
  me: () => api.get<ApiUser>("/users/me"),
};

// ---------- Categories ----------
export const categoriesApi = {
  list: () => api.get<ApiCategory[]>("/categories"),
};

// ---------- Documents ----------
export const documentsApi = {
  search: (params: { q?: string; category?: string; language?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== "") qs.set(k, String(v));
    });
    return api.get<SearchResult>(`/documents?${qs.toString()}`);
  },
  get: (id: number | string) => api.get<ApiDocument>(`/documents/${id}`),
  download: (id: number | string) => api.post<ApiDocument>(`/documents/${id}/download`),
  create: (data: Partial<ApiDocument> & { categoryId?: number }) => api.post<ApiDocument>("/documents", data),
  update: (id: number | string, data: Partial<ApiDocument> & { categoryId?: number }) =>
    api.put<ApiDocument>(`/documents/${id}`, data),
  remove: (id: number | string) => api.delete<{ success: boolean }>(`/documents/${id}`),
  uploadFile: async (id: number | string, file: File): Promise<ApiDocument> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("adit_token") : null;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_URL}/documents/${id}/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new ApiError(body.message || "Imeshindikana kupakia PDF.", res.status);
    }
    return res.json();
  },
  uploadCover: async (id: number | string, file: File): Promise<ApiDocument> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("adit_token") : null;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_URL}/documents/${id}/cover`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new ApiError(body.message || "Imeshindikana kupakia picha.", res.status);
    }
    return res.json();
  },
};

// ---------- Favorites ----------
export const favoritesApi = {
  list: () => api.get<any[]>("/favorites"),
  add: (documentId: number | string) => api.post<{ success: boolean }>(`/favorites/${documentId}`),
  remove: (documentId: number | string) => api.delete<{ success: boolean }>(`/favorites/${documentId}`),
};

// ---------- Downloads ----------
export const downloadsApi = {
  history: () => api.get<any[]>("/downloads/history"),
};

// ---------- Notifications ----------
export const notificationsApi = {
  list: () => api.get<{ id: number; title: string; message: string; created_at: string }[]>('/notifications'),
  create: (data: { title: string; message: string }) =>
    api.post<{ id: number; title: string; message: string }>('/notifications', data),
  delete: (id: number | string) => api.delete<{ success: boolean }>(`/notifications/${id}`),
};

// ---------- Admin Users ----------
export type AdminUser = ApiUser & { id: number };
export const adminUsersApi = {
  list: () => api.get<AdminUser[]>('/users'),
  setRole: (id: number, roleId: number) => api.put<AdminUser>(`/users/${id}/role`, { roleId }),
  delete: (id: number) => api.delete<{ success: boolean }>(`/users/${id}`),
};

// ---------- Password Reset ----------
export const passwordResetApi = {
  request: (email: string) => api.post<{ message: string; token?: string }>('/auth/forgot-password', { email }),
  reset: (token: string, password: string) => api.post<{ message: string }>('/auth/reset-password', { token, password }),
};

// ---------- Reports ----------
export const reportsApi = {
  overview: () =>
    api.get<{
      totalUsers: number;
      totalDocuments: number;
      totalDownloads: number;
      downloadsPerDay: { day: string; count: number }[];
      mostDownloaded: { id: number; catalogNo: string; title: string; downloadCount: number }[];
    }>("/reports/overview"),
};
