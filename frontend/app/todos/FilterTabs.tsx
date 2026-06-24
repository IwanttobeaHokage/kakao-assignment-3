"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const FILTERS = [
  { key: "all", label: "전체" },
  { key: "active", label: "진행 중" },
  { key: "completed", label: "완료" },
];

export default function FilterTabs() {
  const searchParams = useSearchParams();
  const current = searchParams.get("filter") ?? "all";

  const buildHref = (filterKey: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filterKey === "all") {
      params.delete("filter");
    } else {
      params.set("filter", filterKey);
    }
    const qs = params.toString();
    return qs ? `/todos?${qs}` : "/todos";
  };

  return (
    <div className="flex gap-2">
      {FILTERS.map(({ key, label }) => {
        const active = current === key;
        return (
          <Link
            key={key}
            href={buildHref(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              active
                ? "bg-green-500 text-white"
                : "bg-lime-100 text-green-700 hover:bg-lime-200"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
