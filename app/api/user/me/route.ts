import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('auth_token')?.value;

        if (!accessToken) {
            return NextResponse.json({ isAdmin: false });
        }

        // Call backend to get current user info
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        });

        if (!response.ok) {
            return NextResponse.json({ isAdmin: false });
        }

        const user = await response.json();
        return NextResponse.json({ isAdmin: user.is_admin || false });
    } catch (error) {
        console.error('[User API] Error:', error);
        return NextResponse.json({ isAdmin: false });
    }
}
