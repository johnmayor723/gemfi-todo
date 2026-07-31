import { NextResponse } from 'next/server';
import { getTodo, updateTodo, deleteTodo } from '@/lib/todos';

export async function GET(_request, { params }) {
  const { id } = await params;
  const todo = getTodo(id);
  if (!todo) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(todo);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  if (body.title !== undefined && !body.title.trim()) {
    return NextResponse.json({ error: 'title cannot be empty' }, { status: 400 });
  }
  const todo = updateTodo(id, body);
  if (!todo) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(todo);
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const ok = deleteTodo(id);
  if (!ok) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
