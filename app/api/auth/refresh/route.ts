import { NextResponse } from 'next/server';
import { refreshAccessToken } from '@/actions/auth';

export async function POST() {
    const result = await refreshAccessToken();

    if (!result.success) {
        return NextResponse.json(
            { error: result.error || 'Token refresh failed' },
            { status: 401 }
        );
    }

    return NextResponse.json({ success: true });
}
