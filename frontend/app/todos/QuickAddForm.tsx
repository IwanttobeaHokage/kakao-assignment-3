"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function QuickAddForm({ date }: { date: string }) {
  const router = useRouter();
  const [text, setText] = useState("");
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
      setErrorMsg("등록에 실패했습니다.");
      return;
    }
    setText("");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (errorMsg) setErrorMsg("");
          }}
          placeholder="할 일을 입력하세요"
          className="flex-1 rounded-xl border border-lime-300 bg-lime-50 px-4 py-3 text-green-900 placeholder:text-green-700/40 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-green-500 px-5 py-3 font-semibold text-white hover:bg-green-600 disabled:opacity-50"
        >
          등록
        </button>
      </div>
      {errorMsg && <p className="mt-2 text-sm text-rose-500">{errorMsg}</p>}
    </form>
  );
}
