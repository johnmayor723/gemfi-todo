'use client';

import { useState } from 'react';
import AddTodoForm from '@/components/AddTodoForm';
import TodoCard from '@/components/TodoCard';

export default function TodoBoard({ initialTodos }) {
  const [todos, setTodos] = useState(initialTodos);

  function replaceTodo(updated) {
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  async function handleAdd({ title, description }) {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    if (!res.ok) return;
    const todo = await res.json();
    setTodos((prev) => [...prev, todo]);
  }

  return (
    <div className="flex flex-col gap-4">
      <AddTodoForm onAdd={handleAdd} />

      {todos.length === 0 && (
        <p className="rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
          No todos yet. Add one above to get started.
        </p>
      )}

      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onChange={replaceTodo}
          onDelete={removeTodo}
        />
      ))}
    </div>
  );
}
