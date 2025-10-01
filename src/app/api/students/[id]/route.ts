import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const connection = await connectDB();
    const { id } = await params;
    const [rows] = await connection.execute<any[]>('SELECT * FROM student WHERE id = ?', [
      id,
    ]);
    await connection.end();
    
    if (!rows[0]) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(rows[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();
    const connection = await connectDB();
    const { id } = await params;
    await connection.execute(
      'UPDATE student SET name = ?, age = ?, course = ? WHERE id = ?',
      [body.name, body.age, body.course, id]
    );
    await connection.end();
    return NextResponse.json({ message: 'Student updated' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const connection = await connectDB();
    const { id } = await params;
    await connection.execute('DELETE FROM student WHERE id = ?', [id]);
    await connection.end();
    return NextResponse.json({ message: 'Student deleted' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}