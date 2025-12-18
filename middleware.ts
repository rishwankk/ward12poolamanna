import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const authCookie = request.cookies.get('auth');
  const { pathname } = request.nextUrl;

  // Protect /dashboard/view
  if (pathname.startsWith('/dashboard/view')) {
    if (!authCookie || authCookie.value !== 'true') {
      return NextResponse.redirect(new URL('/dashboard/login', request.url));
    }
  }

  // Redirect logged-in users away from login page
  if (pathname === '/dashboard/login' && authCookie?.value === 'true') {
    return NextResponse.redirect(new URL('/dashboard/view', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
