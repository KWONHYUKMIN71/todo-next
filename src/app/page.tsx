"use client";

import { useTodos } from "@/hooks/useTodos";
import TodoInput from "@/components/TodoInput";
import TodoItem from "@/components/TodoItem";
import TodoFilter from "@/components/TodoFilter";

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
  } = useTodos();

  const hasCompleted = todos.some((t) => t.completed);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 tracking-tight">할일 목록</h1>
          <p className="text-gray-500 mt-2 text-sm">오늘의 할일을 관리하세요</p>
        </div>

        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl border border-gray-100 p-6 space-y-5">
          <TodoInput onAdd={addTodo} />

          <TodoFilter
            filter={filter}
            setFilter={setFilter}
            activeCount={activeCount}
            hasCompleted={hasCompleted}
            onClearCompleted={clearCompleted}
          />

          {todos.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <svg className="mx-auto w-12 h-12 mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-sm">할일이 없습니다</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          )}
        </div>

        <p className="text-center text-xs text-gray-400">항목을 더블클릭하면 편집할 수 있습니다</p>
      </div>
    </main>
  );
}
