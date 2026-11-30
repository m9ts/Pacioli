import { NextResponse, type NextRequest } from 'next/server';

// Rotas públicas de autenticação: landing (/), cadastro e login.
// /app/* exige sessão — sem token, volta para a landing.
const AUTH_PATHS = ['/registrar', '/entrar'];
// Abertas mesmo com sessão: confirmar e-mail e redefinir senha usam token na URL.
const OPEN_PATHS = ['/verificar-email', '/recuperar-senha', '/redefinir-senha'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get('sc_token')?.value);

  if (OPEN_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  if (AUTH_PATHS.includes(pathname)) {
    if (hasToken) {
      return NextResponse.redirect(new URL('/app/dashboard', request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/app')) {
    if (!hasToken) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // Landing (e demais páginas públicas): sempre acessível.
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)'],
};
