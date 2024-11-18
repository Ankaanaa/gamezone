
import type { NextAuthConfig } from 'next-auth'
import NextAuth from "next-auth"
import Credentials from 'next-auth/providers/credentials'
import GitHubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
const clientIdGoogle = process.env.GOOGLE_CLIENT_ID ?? '';
const clientSecretGoogle = process.env.GOOGLE_CLIENT_SECRET ?? '';
interface Usercheck {
  id: string;
  email: string;
  password: string;
}

 const authOptions  = {
  providers: [
    GoogleProvider({
      clientId: clientIdGoogle,
      clientSecret: clientSecretGoogle,
    }),
    GitHubProvider({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret:process.env.AUTH_GITHUB_SECRET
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
  // callbacks:{
  //   async jwt({token, account}) {
  //     if (account?.provider === "github") {
  //       token.id = account.id;
  //       token.accessToken = account.access_token; // Сохраняем токен для дальнейшего использования
  //     }
  //     return token;
  //   },
    
  //   }
  // },
  secret: process.env.AUTH_SECRET || 'development_secret',
  pages:{
    signIn: '/signin'
  }
} satisfies NextAuthConfig;

// Экспортируем конфигурацию для использования в других местах
const { handlers, auth, signIn, signOut } = NextAuth(authOptions);

// Экспортируем только один раз authOptions
export { auth, authOptions, handlers, signIn, signOut }

