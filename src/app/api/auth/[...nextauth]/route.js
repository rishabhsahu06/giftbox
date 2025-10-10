import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const handler = NextAuth({
  providers: [
    // === Google OAuth Provider ===
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // === Email/Password Credentials Provider ===
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        await dbConnect();

        // Find user by email, and make sure to include the password
        const user = await User.findOne({ email: credentials.email }).select('+password');
        
        if (!user) {
          throw new Error('Invalid email or password');
        }

        // Check if password matches using the method from your User model
        const isPasswordMatched = await user.comparePassword(credentials.password);

        if (!isPasswordMatched) {
          throw new Error('Invalid email or password');
        }

        return user; // On success, return the user object
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/auth/signin', // Your custom sign-in page URL
  },
  callbacks: {
    // This callback handles user creation in DB for OAuth providers (like Google)
    async signIn({ user, account, profile }) {
      if (account.provider === 'google') {
        try {
          await dbConnect();
          const existingUser = await User.findOne({ email: profile.email });
          if (!existingUser) {
            // If user doesn't exist, create a new one
            await User.create({
              email: profile.email,
              name: profile.name,
              // Note: password is not required for OAuth users
            });
          }
          return true; // Allow sign-in
        } catch (error) {
          console.error("Error during Google sign-in user check/creation:", error);
          return false; // Prevent sign-in on error
        }
      }
      return true; // Allow sign-in for credentials
    },
    // This adds custom data (like id and role) to the JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user._id;
        token.role = user.role;
      }
      return token;
    },
    // This makes the custom data available in the client-side session object
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };