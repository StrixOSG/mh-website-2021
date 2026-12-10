import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const WORK_SUBDOMAINS = new Set(['work', 'design']);

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const subdomain = host.split('.')[0];

  if (WORK_SUBDOMAINS.has(subdomain)) {
    const { pathname } = request.nextUrl;
    if (pathname === '/') {
      const url = request.nextUrl.clone();
      url.pathname = '/work';
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
