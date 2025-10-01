import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';

export async function GET() {
  try {
    const connection = await connectDB();
    const [rows] = await connection.execute('SELECT * FROM student');
    await connection.end();
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const connection = await connectDB();
    await connection.execute(
      'INSERT INTO student (name, age, course) VALUES (?, ?, ?)',
      [body.name, body.age, body.course]
    );
    await connection.end();
    return NextResponse.json({ message: 'Student created' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}