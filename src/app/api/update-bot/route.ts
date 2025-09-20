import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  const apiKey = process.env.OPENMIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    const { uid, ...updateData } = await request.json();

    if (!uid) {
      return NextResponse.json({ error: 'Bot UID is required' }, { status: 400 });
    }

    const updateUrl = `https://api.openmic.ai/v1/bots/${uid}`;

    const response = await fetch(updateUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    const responseData = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: responseData.error || 'Failed to update bot' }, { status: response.status });
    }

    return NextResponse.json(responseData);

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}