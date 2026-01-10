import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import { verifyPassword } from '@/lib/auth'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials) return null
        const user = await prisma.user.findUnique({ where: { email: credentials.email } })
        if (!user) return null
        const ok = verifyPassword(credentials.password, user.password)
        if (!ok) return null
        // return minimal user object
        return { id: user.id, name: user.username, email: user.email }
      }
    })
  ],
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      // attach user id on first sign in
      if (user) token.id = (user as any).id
      return token
    },
    async session({ session, token }) {
      // expose id on session.user
      (session.user as any).id = (token as any).id
      return session
    }
  }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
