import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ACCESS_TOKEN_COOKIE = 'auth_token';

// Public routes that don't require authentication
const publicRoutes = ['/login', '/register', '/auth/callback'];

// Routes that should redirect to dashboard if user is authenticated
const authRoutes = ['/login', '/register'];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
    const isAuthenticated = !!token;

    // Check if the current route is public
    const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

    // Check if the current route is an auth route (login/register)
    const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

    // If user is authenticated and trying to access auth routes (login/register)
    // Redirect them to the dashboard
    if (isAuthenticated && isAuthRoute) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    // If user is not authenticated and trying to access protected routes
    // Redirect them to login
    if (!isAuthenticated && !isPublicRoute) {
        const loginUrl = new URL('/login', request.url);
        // Add the original URL as a redirect parameter
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images, etc.)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
