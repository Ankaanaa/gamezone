
// import type { NextAuthOptions } from 'next-auth'
import NextAuth from "next-auth"
import Credentials from 'next-auth/providers/credentials'
import GitHubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
const clientIdGoogle = process.env.GOOGLE_CLIENT_ID ?? '';
const clientSecretGoogle = process.env.GOOGLE_CLIENT_SECRET ?? '';

export const {auth, handlers, signIn, signOut}  = NextAuth({
  providers: [
    GoogleProvider({
      clientId: clientIdGoogle,
      clientSecret: clientSecretGoogle,
    }),
    GitHubProvider({
      clientId: process.env.AUTH_GITHUB_ID as string,
      clientSecret:process.env.AUTH_GITHUB_SECRET as string
    }),
    Credentials({
      credentials: {
        email:{label:'email', type:'email', required: true},
        password:{label:'password', type:'password', required:true},
      },
      async authorize(credentials) {
        return null
      },
    })
  ],
  secret: process.env.AUTH_SECRET || 'development_secret',
  pages:{
    signIn: '/signin'
  },
  session:{strategy:'jwt'}
}) ;

// Экспортируем конфигурацию для использования в других местах
//  const { handlers, auth, signIn, signOut } = NextAuth(authOptions);

// // Экспортируем только один раз authOptions
// export { auth, authOptions, handlers, signIn, signOut }
