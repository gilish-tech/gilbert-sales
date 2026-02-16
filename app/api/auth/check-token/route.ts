import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getTimeUntilExpiry } from '@/lib/token-manager';

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) {
        return NextResponse.json({ token: null, expiresIn: 0 }, { status: 401 });
    }

    const expiresIn = getTimeUntilExpiry(token);

    return NextResponse.json({ token, expiresIn });
}
