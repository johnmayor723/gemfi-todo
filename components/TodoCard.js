'use client';

import { useState } from 'react';
import SubtaskList from '@/components/SubtaskList';

async function api(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export default function TodoCard({ todo, onChange, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [saving, setSaving] = useState(false);

  const pct = todo.totalCount ? Math.round((todo.completedCount / todo.totalCount) * 100) : 0;
  const done = todo.totalCount > 0 && todo.completedCount === todo.totalCount;

  async function saveEdit() {
    if (!title.trim() || saving) return;
    setSaving(true);
    try {
      const updated = await api(`/api/todos/${todo.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: title.trim(), description }),
      });
      onChange(updated);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${todo.title}" and all its sub-activities?`)) return;
    await api(`/api/todos/${todo.id}`, { method: 'DELETE' });
    onDelete(todo.id);
  }

  return (
    <div className="rounded-lg border border-zinc-300 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-0.5 shrink-0 text-zinc-400 transition hover:text-zinc-600 dark:hover:text-zinc-200"
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          <span className={`inline-block transition-transform ${expanded ? 'rotate-90' : ''}`}>
            ▶
          </span>
        </button>

        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex flex-col gap-2">
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-md border border-zinc-300 px-2 py-1 text-sm font-medium outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800"
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="resize-none rounded-md border border-zinc-300 px-2 py-1 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800"
                placeholder="Description (optional)"
              />
              <div className="flex gap-2">
                <button
                  onClick={saveEdit}
                  disabled={saving}
                  className="rounded-md bg-black px-3 py-1 text-xs font-medium text-white disabled:opacity-40 dark:bg-white dark:text-black"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setTitle(todo.title);
                    setDescription(todo.description);
                    setEditing(false);
                  }}
                  className="rounded-md px-3 py-1 text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <h2
                  className={`truncate text-sm font-medium ${
                    done ? 'text-zinc-400 line-through' : 'text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {todo.title}
                </h2>
                {done && (
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:bg-green-900/40 dark:text-green-400">
                    Done
                  </span>
                )}
              </div>
              {todo.description && (
                <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {todo.description}
                </p>
              )}
              {todo.totalCount > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                    <div
                      className="h-full rounded-full bg-black dark:bg-white"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {todo.completedCount}/{todo.totalCount}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {!editing && (
          <div className="flex shrink-0 gap-1">
            <button
              onClick={() => setEditing(true)}
              className="rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="rounded-md px-2 py-1 text-xs text-red-500 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-900/20"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-zinc-200 px-4 pb-4 pt-3 dark:border-zinc-800">
          <SubtaskList todo={todo} onChange={onChange} />
        </div>
      )}
    </div>
  );
}
