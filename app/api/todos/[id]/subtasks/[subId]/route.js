import { NextResponse } from 'next/server';
import { updateSubtask, deleteSubtask } from '@/lib/todos';

export async function PATCH(request, { params }) {
  const { id, subId } = await params;
  const body = await request.json();
  if (body.text !== undefined && !body.text.trim()) {
    return NextResponse.json({ error: 'text cannot be empty' }, { status: 400 });
  }
  const todo = updateSubtask(id, subId, body);
  if (!todo) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(todo);
}

export async function DELETE(_request, { params }) {
  const { id, subId } = await params;
  const todo = deleteSubtask(id, subId);
  if (!todo) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(todo);
}
