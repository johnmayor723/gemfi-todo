import { listTodos } from '@/lib/todos';
import TodoBoard from '@/components/TodoBoard';

// This reads live data straight out of SQLite on every request; it must
// never be statically prerendered at build time.
export const dynamic = 'force-dynamic';

export default function HomePage() {
  const todos = listTodos();
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            GemFi Launch Checklist
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Track each phase of the production rollout and its sub-activities.
          </p>
        </header>
        <TodoBoard initialTodos={todos} />
      </main>
    </div>
  );
}
