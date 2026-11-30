import { NextResponse, type NextRequest } from 'next/server';

// Rotas públicas de autenticação: landing (/), cadastro e login.
// /app/* exige sessão — sem token, volta para a landing.
const AUTH_PATHS = ['/registrar', '/entrar'];
// Abertas mesmo com sessão: confirmar e-mail e redefinir senha usam token na URL.
const OPEN_PATHS = ['/verificar-email', '/recuperar-senha', '/redefinir-senha'];
// Mesmo sufixo usado pela API para identificar sessões descartáveis de visitante.
const GUEST_EMAIL_SUFFIX = '@visitante.pacioli.local';

type SessionPayload = { email?: string; exp?: number };

/** Lê o conteúdo do JWT sem validar a assinatura (a API continua sendo a autoridade). */
function readSession(raw?: string): SessionPayload | null {
  if (!raw) return null;
  const part = raw.split('.')[1];
  if (!part) return null;
  try {
    const normalized = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const payload = JSON.parse(atob(padded)) as SessionPayload;
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = readSession(request.cookies.get('sc_token')?.value);
  const isGuest = Boolean(session?.email?.endsWith(GUEST_EMAIL_SUFFIX));

  if (OPEN_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  if (AUTH_PATHS.includes(pathname)) {
    // Visitantes e sessões inválidas precisam ver o cadastro/login normalmente.
    if (session && !isGuest) {
      return NextResponse.redirect(new URL('/app/dashboard', request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/app')) {
    if (!session) {
      const response = NextResponse.redirect(new URL('/', request.url));
      // Descarta cookie expirado/inválido para não prender o visitante em um vai-e-vem.
      if (request.cookies.get('sc_token')) response.cookies.delete('sc_token');
      return response;
    }
    return NextResponse.next();
  }

  // Landing (e demais páginas públicas): sempre acessível.
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)'],
};
