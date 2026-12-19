import type { Goal } from "../types/goal";

const API_URL = "http://localhost:5000/api/goals";

async function request<T>(
  url: string,
  token: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Goal API request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const goalRepository = {
  getAll(token: string) {
    return request<Goal[]>(API_URL, token);
  },

  create(data: Omit<Goal, "id">, token: string) {
    return request<Goal>(API_URL, token, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update(
    id: number,
    changes: Partial<Omit<Goal, "id">>,
    token: string
  ) {
    return request<Goal>(`${API_URL}/${id}`, token, {
      method: "PATCH",
      body: JSON.stringify(changes),
    });
  },

  remove(id: number, token: string) {
    return request<void>(`${API_URL}/${id}`, token, {
      method: "DELETE",
    });
  },
};