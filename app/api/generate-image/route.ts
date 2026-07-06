import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
    const { prompt } = await request.json();
    const apiUrl = process.env.NAVIA_API_URL || 'http://localhost:8000';

    try {
        // Forward the request to the external backend, passing the client's abort signal
        const response = await fetch(`${apiUrl}/generate-image`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt }),
            signal: request.signal, // Automatically aborts when client disconnects
        });

        if (!response.ok) {
            const errorText = await response.text();
            return new Response(
                JSON.stringify({ error: errorText || `Generation failed: ${response.statusText}` }),
                { status: response.status, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // Stream the image bytes back to the client
        return new Response(response.body, {
            headers: {
                'Content-Type': 'image/png',
                'Cache-Control': 'no-store',
            },
        });
    } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
            return new Response(
                JSON.stringify({ error: 'Request cancelled' }),
                { status: 499, headers: { 'Content-Type': 'application/json' } }
            );
        }

        return new Response(
            JSON.stringify({ error: error instanceof Error ? error.message : 'Internal server error' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
