"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addDays, getMonday, todayStr } from "./date";

const WEEKDAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"];

export default function WeekCalendar({ selectedDate }: { selectedDate: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [weekStart, setWeekStart] = useState(() => getMonday(selectedDate));
  const today = todayStr();

  const selectDate = (dateStr: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", dateStr);
    router.push(`/todos?${params.toString()}`);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setWeekStart((w) => addDays(w, -7))}
          aria-label="이전 주"
          className="rounded-full bg-lime-100 text-green-700 w-9 h-9 flex items-center justify-center text-lg hover:bg-lime-200"
        >
          ‹
        </button>
        <span className="text-sm font-medium text-green-700">{weekStart} 주</span>
        <button
          type="button"
          onClick={() => setWeekStart((w) => addDays(w, 7))}
          aria-label="다음 주"
          className="rounded-full bg-lime-100 text-green-700 w-9 h-9 flex items-center justify-center text-lg hover:bg-lime-200"
        >
          ›
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {WEEKDAY_LABELS.map((label, i) => {
          const dateStr = addDays(weekStart, i);
          const active = dateStr === selectedDate;
          const isToday = dateStr === today;
          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => selectDate(dateStr)}
              className={`flex flex-col items-center gap-1 rounded-2xl py-3 transition ${
                active
                  ? "bg-green-500 text-white shadow-md scale-105"
                  : "bg-lime-100 text-green-700 hover:bg-lime-200"
              }`}
            >
              <span className="text-xs">{label}</span>
              <span
                className={`text-lg font-bold ${
                  isToday && !active ? "text-lime-600" : ""
                }`}
              >
                {Number(dateStr.slice(8, 10))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
