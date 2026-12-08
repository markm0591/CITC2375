import type { ProjectItem } from "./types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

export async function loadItems(): Promise<ProjectItem[]> {
  const response = await fetch(`${API_URL}/api/items`);
  if (!response.ok) {
    throw new Error(`Unable to load data: ${response.status}`);
  }
  return response.json() as Promise<ProjectItem[]>;
}

export async function createItem(
  newItem: Omit<ProjectItem, "id">
): Promise<ProjectItem> {
  const response = await fetch(`${API_URL}/api/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newItem),
  });

  if (!response.ok) {
    throw new Error(`Unable to create item: ${response.status}`);
  }

  return response.json() as Promise<ProjectItem>;
}
