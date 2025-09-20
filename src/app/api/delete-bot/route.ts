import { NextResponse } from 'next/server';

export async function DELETE(request: Request) {
  const apiKey = process.env.OPENMIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    const { uid } = await request.json();

    if (!uid) {
      return NextResponse.json({ error: 'Bot UID is required' }, { status: 400 });
    }

    const deleteUrl = `https://api.openmic.ai/v1/bots/${uid}`;

    const response = await fetch(deleteUrl, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json({ error: errorData.error || 'Failed to delete bot' }, { status: response.status });
    }

    if (response.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    return NextResponse.json(await response.json());

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}