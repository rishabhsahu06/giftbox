// src/app/api/auth/[...nextauth]/route.js
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: { /* ... */ },
      async authorize(credentials) {
        await dbConnect();
        const user = await User.findOne({ email: credentials.email }).select('+password');
        if (!user || user.provider !== 'credentials') { // Ensure they are not a Google user
          throw new Error('Invalid credentials or sign-in method.');
        }
        const isPasswordMatched = await user.comparePassword(credentials.password);
        if (!isPasswordMatched) {
          throw new Error('Invalid credentials.');
        }
        return user;
      },
    }),
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: '/auth/signin' },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider === 'google') {
        try {
          await dbConnect();
          let existingUser = await User.findOne({ email: profile.email });
          if (!existingUser) {
            // If user doesn't exist, create a new one for Google sign-in
            existingUser = await User.create({
              email: profile.email,
              name: profile.name,
              provider: 'google', // Set the provider
              // NO PASSWORD
            });
          }
          // Attach the MongoDB user ID to the user object for the JWT callback
          user.id = existingUser._id.toString(); 
          return true; // Allow sign-in
        } catch (error) {
          console.error("Error during Google sign-in user check/creation:", error);
          return false; // Prevent sign-in on error
        }
      }
      return true; // Allow sign-in for credentials
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id || user._id; // Use ID from signIn callback or authorize
        // You can also add other fields like role here from your DB user
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        // Add other fields to session here
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };