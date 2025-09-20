import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.OPENMIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    const response = await fetch('https://api.openmic.ai/v1/bots', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch from OpenMic API: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}