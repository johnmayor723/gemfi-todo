import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { randomUUID } from 'crypto';
import { seedPhases } from './seed-data';

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'todos.db');

// Next.js dev mode hot-reloads modules; stash the connection on `global`
// so we don't reopen (and re-seed) the sqlite file on every request.
const globalForDb = globalThis;

function createConnection() {
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      position INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subtasks (
      id TEXT PRIMARY KEY,
      todo_id TEXT NOT NULL REFERENCES todos(id) ON DELETE CASCADE,
      text TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      position INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_subtasks_todo_id ON subtasks(todo_id);
  `);

  const todoCount = db.prepare('SELECT COUNT(*) AS n FROM todos').get().n;
  if (todoCount === 0) {
    seedDatabase(db);
  }

  return db;
}

function seedDatabase(db) {
  const now = new Date().toISOString();
  const insertTodo = db.prepare(`
    INSERT INTO todos (id, title, description, position, created_at, updated_at)
    VALUES (@id, @title, @description, @position, @created_at, @updated_at)
  `);
  const insertSubtask = db.prepare(`
    INSERT INTO subtasks (id, todo_id, text, completed, position, created_at, updated_at)
    VALUES (@id, @todo_id, @text, @completed, @position, @created_at, @updated_at)
  `);

  const seedAll = db.transaction((phases) => {
    phases.forEach((phase, todoIndex) => {
      const todoId = randomUUID();
      insertTodo.run({
        id: todoId,
        title: phase.title,
        description: phase.description || '',
        position: todoIndex,
        created_at: now,
        updated_at: now,
      });
      phase.items.forEach((text, subIndex) => {
        insertSubtask.run({
          id: randomUUID(),
          todo_id: todoId,
          text,
          completed: 0,
          position: subIndex,
          created_at: now,
          updated_at: now,
        });
      });
    });
  });

  seedAll(seedPhases);
}

export function getDb() {
  if (!globalForDb._db) {
    globalForDb._db = createConnection();
  }
  return globalForDb._db;
}
