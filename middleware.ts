import { NextRequest, NextResponse } from 'next/server'

const USERNAME = 'reviewer'

export function middleware(request: NextRequest) {
  const password = process.env.SITE_PASSWORD

  // Fail closed: block all access if SITE_PASSWORD is not configured
  if (!password) {
    return new NextResponse(
      'Access denied. SITE_PASSWORD environment variable is not set.',
      { status: 503 }
    )
  }

  const authHeader = request.headers.get('authorization')

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ')

    if (scheme === 'Basic' && encoded) {
      const decoded = atob(encoded)
      const [user, ...passParts] = decoded.split(':')
      const pass = passParts.join(':') // handle passwords containing colons

      if (user === USERNAME && pass === password) {
        return NextResponse.next()
      }
    }
  }

  // Prompt for credentials
  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Site Preview"',
    },
  })
}

export const config = {
  matcher: [
    /*
     * Protect all routes EXCEPT:
     * - _next/static  (bundled JS/CSS)
     * - _next/image   (image optimization)
     * - favicon.ico
     * - Static assets in /public (images, SVGs, etc.)
     */
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)).*)',
  ],
}
