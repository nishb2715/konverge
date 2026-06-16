import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const token = request.cookies.get('konverge_token')?.value;
    const { pathname } = request.nextUrl;

    // Protected routes for seekers
    const seekerRoutes = ['/dashboard', '/profile'];
    // Protected routes for recruiters
    const recruiterRoutes = ['/recruiter/dashboard', '/recruiter/post', '/recruiter/review'];
    // All protected routes
    const protectedRoutes = [...seekerRoutes, ...recruiterRoutes, '/onboarding'];

    const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

    if (isProtected && !token) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Redirect authenticated users away from login/signup
    const authRoutes = ['/login', '/signup'];
    if (authRoutes.includes(pathname) && token) {
        // We can't decode JWT here without crypto, so just redirect to a safe landing
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/profile/:path*',
        '/onboarding/:path*',
        '/recruiter/:path*',
        '/login',
        '/signup',
    ],
};
