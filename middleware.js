import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Define protected routes
  const protectedPaths = ['/profile', '/checkout', '/orders'];

  const { pathname } = req.nextUrl;

  // If the user is not authenticated and is trying to access a protected path
  if (!token && protectedPaths.some(path => pathname.startsWith(path))) {
    // Redirect them to the sign-in page
    const signInUrl = new URL('/auth/signin', req.url);
    signInUrl.searchParams.set('callbackUrl', req.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  // If the user is authenticated, let them proceed
  return NextResponse.next();
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    '/profile/:path*',
    '/checkout/:path*',
    '/orders/:path*',
    // You can add more paths here
  ],
};