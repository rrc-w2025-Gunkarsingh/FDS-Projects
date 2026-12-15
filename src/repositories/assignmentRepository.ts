import type { Assignment } from "../types/assignment";

const API_URL = "http://localhost:5000/api/assignments";

async function handleResponse(response: Response) {
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Assignment request failed");
  }
}

function getHeaders(token: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export const assignmentRepository = {
  getAllAssignments: async (token: string): Promise<Assignment[]> => {
    const response = await fetch(API_URL, {
      headers: getHeaders(token),
    });

    await handleResponse(response);
    return response.json();
  },

  getAssignmentById: async (
    id: number,
    token: string
  ): Promise<Assignment> => {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: getHeaders(token),
    });

    await handleResponse(response);
    return response.json();
  },

  addAssignment: async (
    assignment: Omit<Assignment, "id">,
    token: string
  ): Promise<Assignment> => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(assignment),
    });

    await handleResponse(response);
    return response.json();
  },

  updateAssignment: async (
    id: number,
    changes: Partial<Omit<Assignment, "id">>,
    token: string
  ): Promise<Assignment> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: getHeaders(token),
      body: JSON.stringify(changes),
    });

    await handleResponse(response);
    return response.json();
  },

  deleteAssignment: async (
    id: number,
    token: string
  ): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    });

    await handleResponse(response);
  },
};