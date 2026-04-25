"use client";

import { useState, FormEvent } from "react";
import { Priority } from "@/types/todo";

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: "low", label: "낮음", color: "bg-blue-100 text-blue-700 border-blue-300" },
  { value: "medium", label: "보통", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  { value: "high", label: "높음", color: "bg-red-100 text-red-700 border-red-300" },
];

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="새 할일을 입력하세요..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-gray-800 placeholder-gray-400 transition"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-300 text-white font-semibold rounded-xl shadow-sm transition disabled:cursor-not-allowed"
        >
          추가
        </button>
      </div>
      <div className="flex gap-2">
        {priorities.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition ${p.color} ${
              priority === p.value ? "ring-2 ring-offset-1 ring-indigo-400" : "opacity-60 hover:opacity-100"
            }`}
          >
            {p.label}
          </button>
        ))}
        <span className="text-xs text-gray-400 self-center ml-1">우선순위</span>
      </div>
    </form>
  );
}
