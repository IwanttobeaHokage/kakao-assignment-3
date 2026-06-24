"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Todo } from "../types";

export default function TodoListClient({
  todos,
  filter,
  search,
}: {
  todos: Todo[];
  filter?: string;
  search?: string;
}) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const toggleDone = async (todo: Todo) => {
    setPendingId(todo.id);
    await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !todo.done }),
    });
    setPendingId(null);
    router.refresh();
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (id: number) => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    setPendingId(id);
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed }),
    });
    setPendingId(null);
    setEditingId(null);
    router.refresh();
  };

  const deleteTodo = async (id: number) => {
    setPendingId(id);
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setPendingId(null);
    router.refresh();
  };

  if (todos.length === 0) {
    const hasActiveQuery = (filter && filter !== "all") || Boolean(search);
    return (
      <p className="py-8 text-center text-green-700/50">
        {hasActiveQuery ? "조건에 맞는 Todo가 없어요." : "이 날짜에 등록된 Todo가 없어요."}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => {
        const isEditing = editingId === todo.id;
        return (
          <li
            key={todo.id}
            className="flex items-center gap-2 rounded-xl border border-lime-200 bg-lime-50 px-4 py-3"
          >
            {isEditing ? (
              <>
                <input
                  autoFocus
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(todo.id);
                    if (e.key === "Escape") cancelEdit();
                  }}
                  className="flex-1 rounded-lg border border-lime-300 bg-white px-3 py-1.5 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <button
                  onClick={() => saveEdit(todo.id)}
                  disabled={pendingId === todo.id}
                  className="rounded-lg bg-green-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-green-600"
                >
                  저장
                </button>
                <button
                  onClick={cancelEdit}
                  className="rounded-lg px-3 py-1.5 text-sm text-green-700 hover:bg-lime-100"
                >
                  취소
                </button>
              </>
            ) : (
              <>
                <span
                  className={`flex-1 ${
                    todo.done ? "text-green-700/40 line-through" : "text-green-900"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => toggleDone(todo)}
                  disabled={pendingId === todo.id}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    todo.done
                      ? "bg-green-500 text-white"
                      : "bg-white text-green-600 border border-green-400 hover:bg-green-50"
                  }`}
                >
                  완료
                </button>
                <button
                  onClick={() => startEdit(todo)}
                  className="rounded-lg bg-lime-200 px-3 py-1.5 text-sm font-semibold text-green-700 hover:bg-lime-300"
                >
                  수정
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  disabled={pendingId === todo.id}
                  className="rounded-lg px-3 py-1.5 text-sm font-semibold text-rose-500 hover:bg-rose-50"
                >
                  삭제
                </button>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
