import { NextResponse } from 'next/server'
import { auth } from './app/auth'

export default auth((req) => {
  console.log('work')
  if (!req.auth) {
    const newUrl = new URL("/signin", req.nextUrl.origin)
    if (req.nextUrl.pathname === '/signin') {
      return NextResponse.next()  
    }
    return NextResponse.redirect(newUrl)
  }
  return NextResponse.next()
})



export const config = {
  matcher: ['/Profile', '/signin'],
};
