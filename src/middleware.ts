import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const isPlaceholder = 
    process.env.NEXT_PUBLIC_SUPABASE_URL === "https://your-project-id.supabase.co" ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL;

  // If we are in demo mode (placeholder keys), allow all access for the recruiter
  if (isPlaceholder) {
    return supabaseResponse;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const isAuthPage = request.nextUrl.pathname.startsWith('/auth')
  const isPublicAsset = request.nextUrl.pathname.includes('.') || request.nextUrl.pathname.startsWith('/_next')
  // Allow public access to store pages for the recruiter to actually see the work!
  const isPublicPage = 
    request.nextUrl.pathname === '/' || 
    request.nextUrl.pathname.startsWith('/product') || 
    request.nextUrl.pathname.startsWith('/category') ||
    request.nextUrl.pathname.startsWith('/about')

  if (isAuthPage || isPublicAsset || isPublicPage) {
    return supabaseResponse
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user && request.nextUrl.pathname !== '/auth/signin') {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/signin'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
