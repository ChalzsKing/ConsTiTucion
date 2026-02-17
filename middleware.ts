import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtDecode } from 'jwt-decode'

export async function middleware(req: NextRequest) {
  let res = NextResponse.next({
    request: {
      headers: req.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          req.cookies.set({ name, value, ...options })
          res = NextResponse.next({
            request: {
              headers: req.headers,
            },
          })
          res.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          req.cookies.set({ name, value: '', ...options })
          res = NextResponse.next({
            request: {
              headers: req.headers,
            },
          })
          res.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  // Refresh session if expired - required for Server Components
  const { data: { session }, error } = await supabase.auth.getSession()

  if (session) {
    console.log('Session:', session)
    console.log('Token:', session.access_token)
    try {
      const decodedToken = jwtDecode(session.access_token)
      console.log('Decoded Token:', decodedToken)
    } catch (e) {
      console.error('Error decoding token:', e)
    }
  }


  // Definir rutas protegidas y públicas
  const protectedRoutes = ['/profile', '/dashboard', '/admin']
  const authRoutes = ['/auth', '/auth/callback']
  const publicRoutes = ['/', '/study', '/exam']

  const isProtectedRoute = protectedRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  )
  const isAuthRoute = authRoutes.some(route =>
    req.nextUrl.pathname.startsWith(route)
  )

  // Si hay error en la sesión y estamos en ruta protegida, redirigir a auth
  if (error && isProtectedRoute) {
    console.log('❌ Error de sesión en ruta protegida:', error.message)
    return NextResponse.redirect(new URL('/auth', req.url))
  }

  // Si no hay sesión y estamos en ruta protegida, redirigir a auth
  if (!session && isProtectedRoute) {
    console.log('⚠️ Usuario no autenticado intentando acceder a ruta protegida')
    return NextResponse.redirect(new URL('/auth', req.url))
  }

  // Si hay sesión válida y estamos en página de auth (excepto callback), redirigir a home
  if (session && isAuthRoute && !req.nextUrl.pathname.includes('callback')) {
    console.log('ℹ️ Usuario ya autenticado redirigido desde auth a home')
    return NextResponse.redirect(new URL('/', req.url))
  }

  return res
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}