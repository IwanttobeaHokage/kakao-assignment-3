"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Todo } from "../../types";
import { buildTodosQuery } from "../query";

export default function TodoEditForm({
  todo,
  filter,
  search,
}: {
  todo: Todo;
  filter?: string;
  search?: string;
}) {
  const router = useRouter();
  const [text, setText] = useState(todo.text);
  const [date, setDate] = useState(todo.date);
  const [done, setDone] = useState(todo.done);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const listHref = `/todos${buildTodosQuery(filter, search)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setErrorMsg("할 일을 입력해주세요.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed, date, done }),
    });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg("Todo 수정에 실패했습니다.");
      return;
    }
    router.push(listHref);
    router.refresh();
  };

  const handleDelete = async () => {
    setSubmitting(true);
    await fetch(`/api/todos/${todo.id}`, { method: "DELETE" });
    router.push(listHref);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (errorMsg) setErrorMsg("");
        }}
        className="rounded-lg border border-gray-300 px-3 py-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2"
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => setDone(e.target.checked)}
        />
        완료
      </label>
      {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-green-600 px-4 py-2 text-white"
        >
          저장하기
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={submitting}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          삭제하기
        </button>
      </div>
    </form>
  );
}
