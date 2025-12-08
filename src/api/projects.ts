import type { Project } from './types';

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/projects`);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}
