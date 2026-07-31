import { NextResponse } from 'next/server';
import { addSubtask } from '@/lib/todos';

export async function POST(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const text = (body.text || '').trim();
  if (!text) {
    return NextResponse.json({ error: 'text is required' }, { status: 400 });
  }
  const todo = addSubtask(id, text);
  if (!todo) return NextResponse.json({ error: 'todo not found' }, { status: 404 });
  return NextResponse.json(todo, { status: 201 });
}
