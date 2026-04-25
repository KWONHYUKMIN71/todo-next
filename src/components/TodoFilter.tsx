"use client";

import { Filter } from "@/types/todo";

interface Props {
  filter: Filter;
  setFilter: (f: Filter) => void;
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
}

const tabs: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

export default function TodoFilter({ filter, setFilter, activeCount, hasCompleted, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
              filter === tab.value
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">
          남은 항목 <span className="font-semibold text-gray-700">{activeCount}</span>개
        </span>
        {hasCompleted && (
          <button
            onClick={onClearCompleted}
            className="text-sm text-red-400 hover:text-red-600 transition"
          >
            완료 삭제
          </button>
        )}
      </div>
    </div>
  );
}
