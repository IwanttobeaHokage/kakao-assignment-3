"use server";

import type { Todo } from "./types";

const BACKEND_URL = process.env.BACKEND_URL;

export async function getTodos(
  filter?: string,
  search?: string,
  date?: string
): Promise<Todo[]> {
  const params = new URLSearchParams();
  if (filter && filter !== "all") params.set("filter", filter);
  if (search) params.set("search", search);
  if (date) params.set("date", date);
  const query = params.toString();
  const res = await fetch(`${BACKEND_URL}/todos${query ? `?${query}` : ""}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Todo 목록을 불러오지 못했습니다.");
  return res.json();
}

export async function getTodo(id: number): Promise<Todo | null> {
  const todos = await getTodos();
  return todos.find((todo) => todo.id === id) ?? null;
}
