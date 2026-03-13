import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { connectDB } from './mongodb';
import User from '@/models/User';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: [
            'openid',
            'email',
            'profile',
            'https://www.googleapis.com/auth/gmail.readonly',
            'https://www.googleapis.com/auth/gmail.send',
          ].join(' '),
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.googleId = profile.sub;
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        token.accessTokenExpires = account.expires_at
          ? account.expires_at * 1000
          : 0;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.googleId = token.googleId as string;
      session.accessToken = token.accessToken as string;
      return session;
    },
    async signIn({ user, account, profile }) {
      if (!user.email) return false;
      try {
        await connectDB();
        await User.findOneAndUpdate(
          { email: user.email },
          {
            email: user.email,
            name: user.name,
            picture: user.image,
            googleId: profile?.sub,
          },
          { upsert: true, new: true }
        );
        return true;
      } catch {
        return false;
      }
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: { strategy: 'jwt' },
});
