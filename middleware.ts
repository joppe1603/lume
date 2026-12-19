import { NextRequest, NextResponse } from 'next/server'

const ADMIN_COOKIE = 'mauyi_admin'
const LOGIN_PATH = '/admin/login'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // These storefront shortcuts lead to the WooCommerce screens that own the data.
  const shopScreens: Record<string, string> = {
    '/admin': 'admin.php?page=mauyi-fulfilment',
    '/admin/orders': 'admin.php?page=wc-orders',
    '/admin/inventory': 'edit.php?post_type=product',
    '/admin/fulfilment': 'admin.php?page=mauyi-fulfilment',
    '/admin/herroepingen': 'admin.php?page=mauyi-withdrawals',
    '/admin/verkooproutes': 'admin.php?page=mauyi-interest',
    '/admin/waitlist': 'admin.php?page=mauyi-interest',
    '/admin/jelly-interesse': 'admin.php?page=mauyi-interest',
  }
  if (shopScreens[pathname]) {
    const shop = process.env.MAUYI_WOO_URL || 'https://mauyi-winkel.13-140-207-204.sslip.io'
    return NextResponse.redirect(new URL('/wp-admin/' + shopScreens[pathname], shop))
  }

  // Only protect /admin/* routes (except the login page itself)
  if (!pathname.startsWith('/admin') || pathname === LOGIN_PATH) {
    return NextResponse.next()
  }

  const cookie = req.cookies.get(ADMIN_COOKIE)
  const isAuthed = cookie?.value === process.env.ADMIN_KEY

  if (!isAuthed) {
    const loginUrl = req.nextUrl.clone()
    loginUrl.pathname = LOGIN_PATH
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
