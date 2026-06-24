"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buildTodosQuery } from "../query";

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function TodoForm({
  filter,
  search,
}: {
  filter?: string;
  search?: string;
}) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [date, setDate] = useState(todayStr());
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setErrorMsg("할 일을 입력해주세요.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed, date, done: false }),
    });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg("Todo 생성에 실패했습니다.");
      return;
    }
    router.push(`/todos${buildTodosQuery(filter, search)}`);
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
        placeholder="할 일을 입력하세요"
        className="rounded-lg border border-gray-300 px-3 py-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="rounded-lg border border-gray-300 px-3 py-2"
      />
      {errorMsg && <p className="text-red-600 text-sm">{errorMsg}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-green-600 px-4 py-2 text-white"
      >
        추가하기
      </button>
    </form>
  );
}
