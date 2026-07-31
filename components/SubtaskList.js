'use client';

import { useState } from 'react';

async function api(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

function SubtaskRow({ todoId, subtask, onChange }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(subtask.text);

  async function toggle() {
    const updated = await api(`/api/todos/${todoId}/subtasks/${subtask.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed: !subtask.completed }),
    });
    onChange(updated);
  }

  async function saveText() {
    if (!text.trim()) return;
    const updated = await api(`/api/todos/${todoId}/subtasks/${subtask.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ text: text.trim() }),
    });
    onChange(updated);
    setEditing(false);
  }

  async function remove() {
    const updated = await api(`/api/todos/${todoId}/subtasks/${subtask.id}`, {
      method: 'DELETE',
    });
    onChange(updated);
  }

  return (
    <li className="group flex items-center gap-2 py-1">
      <input
        type="checkbox"
        checked={subtask.completed}
        onChange={toggle}
        className="h-4 w-4 shrink-0 accent-black dark:accent-white"
      />
      {editing ? (
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={saveText}
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveText();
            if (e.key === 'Escape') {
              setText(subtask.text);
              setEditing(false);
            }
          }}
          className="flex-1 rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800"
        />
      ) : (
        <span
          onClick={() => setEditing(true)}
          className={`flex-1 cursor-text text-sm ${
            subtask.completed
              ? 'text-zinc-400 line-through'
              : 'text-zinc-700 dark:text-zinc-200'
          }`}
        >
          {subtask.text}
        </span>
      )}
      <button
        onClick={remove}
        className="shrink-0 rounded px-1.5 text-xs text-zinc-300 opacity-0 transition hover:text-red-500 group-hover:opacity-100 dark:text-zinc-600"
        aria-label="Delete sub-activity"
      >
        ✕
      </button>
    </li>
  );
}

export default function SubtaskList({ todo, onChange }) {
  const [newText, setNewText] = useState('');
  const [adding, setAdding] = useState(false);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newText.trim() || adding) return;
    setAdding(true);
    try {
      const updated = await api(`/api/todos/${todo.id}/subtasks`, {
        method: 'POST',
        body: JSON.stringify({ text: newText.trim() }),
      });
      onChange(updated);
      setNewText('');
    } finally {
      setAdding(false);
    }
  }

  return (
    <div>
      {todo.subtasks.length > 0 && (
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {todo.subtasks.map((s) => (
            <SubtaskRow key={s.id} todoId={todo.id} subtask={s} onChange={onChange} />
          ))}
        </ul>
      )}
      <form onSubmit={handleAdd} className="mt-2 flex gap-2">
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Add a sub-activity…"
          className="flex-1 rounded-md border border-zinc-300 px-2 py-1 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800"
        />
        <button
          type="submit"
          disabled={!newText.trim() || adding}
          className="rounded-md border border-zinc-300 px-2 py-1 text-xs font-medium text-zinc-600 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300"
        >
          Add
        </button>
      </form>
    </div>
  );
}
