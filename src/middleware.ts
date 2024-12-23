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
  matcher: ['/Profile', '/signin', '/another-path'],
};

// const DEFAULT_LOGIN_REDIRECT = "/";  // Пример редиректа после входа
// const apiAuthPrefix = "/api/auth";  // Префикс для API маршрутов
// const publicRoutes = ["/", "/about", "/contact"];  // Публичные маршруты
// const authRoutes = ["/Profile", "/dashboard"];  // Защищенные маршруты
// import { NextResponse } from 'next/server'
// import { auth } from './app/auth'
// export default  auth((req: any) => {

//   const {pathname} = req.nextUrl
//   if (!req.auth) {
//     if(pathname !== '/signin') {
//         const newUrl = new URL("/signin", req.nextUrl)
//         return NextResponse.redirect(newUrl)
//     }
//   } else {
//     if(pathname === '/signin') {
//         const Profile = new URL("/Profile", req.nextUrl)
//         return NextResponse.redirect(Profile)
//     }
//   }
//   return NextResponse.next()

// })