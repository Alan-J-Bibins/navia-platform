import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

        const response = await fetch(`${apiUrl}/activity/social_story/evaluate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ story: body.story }),
        });

        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            const text = await response.text();
            console.error('Non-JSON response from external API:', text);
            return NextResponse.json(
                { error: `External API returned non-JSON response: ${response.statusText}` },
                { status: response.status }
            );
        }

        if (!response.ok) {
            const error = await response.json();
            return NextResponse.json(
                { error: error.message || `Evaluation failed: ${response.statusText}` },
                { status: response.status }
            );
        }

        const result = await response.json();
        return NextResponse.json(result);
    } catch (error) {
        console.error('API route error:', error);
        
        if (error instanceof Error && error.name === 'AbortError') {
            return NextResponse.json(
                { error: 'Request cancelled' },
                { status: 499 }
            );
        }
        
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
