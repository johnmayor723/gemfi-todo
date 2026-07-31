import { NextResponse } from 'next/server';
import { listTodos, createTodo } from '@/lib/todos';

export async function GET() {
  return NextResponse.json(listTodos());
}

export async function POST(request) {
  const body = await request.json();
  const title = (body.title || '').trim();
  if (!title) {
    return NextResponse.json({ error: 'title is required' }, { status: 400 });
  }
  const todo = createTodo({ title, description: body.description || '' });
  return NextResponse.json(todo, { status: 201 });
}
