import { NextResponse } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';

const logFilePath = path.join(process.cwd(), 'src/app/api/post-call/call-logs.json');

export async function GET() {
  try {
    const fileContents = await fs.readFile(logFilePath, 'utf8');
    const logs = JSON.parse(fileContents);
    return NextResponse.json(logs);
  } catch (error) {
    return NextResponse.json([]);
  }
}