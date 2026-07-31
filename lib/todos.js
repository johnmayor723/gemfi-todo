import { randomUUID } from 'crypto';
import { getDb } from './db';

function serializeTodo(db, todoRow) {
  const subtasks = db
    .prepare('SELECT * FROM subtasks WHERE todo_id = ? ORDER BY position ASC, created_at ASC')
    .all(todoRow.id)
    .map((s) => ({
      id: s.id,
      text: s.text,
      completed: !!s.completed,
      createdAt: s.created_at,
      updatedAt: s.updated_at,
    }));

  return {
    id: todoRow.id,
    title: todoRow.title,
    description: todoRow.description,
    createdAt: todoRow.created_at,
    updatedAt: todoRow.updated_at,
    subtasks,
    totalCount: subtasks.length,
    completedCount: subtasks.filter((s) => s.completed).length,
  };
}

export function listTodos() {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM todos ORDER BY position ASC, created_at ASC').all();
  return rows.map((row) => serializeTodo(db, row));
}

export function getTodo(id) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  return row ? serializeTodo(db, row) : null;
}

export function createTodo({ title, description = '' }) {
  const db = getDb();
  const now = new Date().toISOString();
  const maxPos = db.prepare('SELECT COALESCE(MAX(position), -1) AS m FROM todos').get().m;
  const id = randomUUID();
  db.prepare(`
    INSERT INTO todos (id, title, description, position, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, title, description, maxPos + 1, now, now);
  return getTodo(id);
}

export function updateTodo(id, { title, description }) {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  db.prepare('UPDATE todos SET title = ?, description = ?, updated_at = ? WHERE id = ?').run(
    title ?? existing.title,
    description ?? existing.description,
    now,
    id
  );
  return getTodo(id);
}

export function deleteTodo(id) {
  const db = getDb();
  const result = db.prepare('DELETE FROM todos WHERE id = ?').run(id);
  return result.changes > 0;
}

export function addSubtask(todoId, text) {
  const db = getDb();
  const todo = db.prepare('SELECT id FROM todos WHERE id = ?').get(todoId);
  if (!todo) return null;
  const now = new Date().toISOString();
  const maxPos = db
    .prepare('SELECT COALESCE(MAX(position), -1) AS m FROM subtasks WHERE todo_id = ?')
    .get(todoId).m;
  const id = randomUUID();
  db.prepare(`
    INSERT INTO subtasks (id, todo_id, text, completed, position, created_at, updated_at)
    VALUES (?, ?, ?, 0, ?, ?, ?)
  `).run(id, todoId, text, maxPos + 1, now, now);
  return getTodo(todoId);
}

export function updateSubtask(todoId, subtaskId, { text, completed }) {
  const db = getDb();
  const existing = db
    .prepare('SELECT * FROM subtasks WHERE id = ? AND todo_id = ?')
    .get(subtaskId, todoId);
  if (!existing) return null;
  const now = new Date().toISOString();
  db.prepare('UPDATE subtasks SET text = ?, completed = ?, updated_at = ? WHERE id = ?').run(
    text ?? existing.text,
    completed === undefined ? existing.completed : completed ? 1 : 0,
    now,
    subtaskId
  );
  // Touch the parent todo's updated_at so "recently changed" sort stays sane.
  db.prepare('UPDATE todos SET updated_at = ? WHERE id = ?').run(now, todoId);
  return getTodo(todoId);
}

export function deleteSubtask(todoId, subtaskId) {
  const db = getDb();
  const result = db
    .prepare('DELETE FROM subtasks WHERE id = ? AND todo_id = ?')
    .run(subtaskId, todoId);
  if (result.changes === 0) return null;
  return getTodo(todoId);
}
