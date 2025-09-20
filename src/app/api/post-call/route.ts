import { NextResponse } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';

const logFilePath = path.join(process.cwd(), 'src/app/api/post-call/call-logs.json');

type CallLog = {
  receivedAt: string;
  callSid: string;
  summary: string;
  transcript: string;
};

export async function POST(request: Request) {
  try {
    const callData = await request.json();

    const newLog: CallLog = {
      receivedAt: new Date().toISOString(),
      callSid: callData.callSid || 'N/A',
      summary: callData.summary || 'No summary available.',
      transcript: callData.transcript || 'No transcript available.',
    };

    let logs: CallLog[] = [];
    try {
      const fileContents = await fs.readFile(logFilePath, 'utf8');
      logs = JSON.parse(fileContents);
    } catch (error) {
      console.log('Log file not found, creating a new one.');
    }

    logs.unshift(newLog);

    await fs.writeFile(logFilePath, JSON.stringify(logs, null, 2));

    return NextResponse.json({ success: true, message: "Log saved" });

  } catch (error) {
    console.error("Error in post-call webhook:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}