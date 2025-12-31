import { connect } from "@/app/lib/dataConnect";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";


export const authOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      //'Sign in with...')
      // name: "Email & Password",
      credentials: {
        // email: {
        //   label: "Email",
        //   type: "email",
        //   placeholder: "enter your email",
        // },
        // password: {
        //   label: "Password",
        //   type: "password",
        //   placeholder: "***** ",
        // },
      },
      async authorize(credentials, req) {
        const { email, password } = credentials;

        console.log(credentials);
        const user = await connect("users").findOne({ email });
        if (!user) return null;
        const isPasswordOk = await bcrypt.compare(password, user.password);

        if (isPasswordOk) {
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
          };
        }

        return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // GitHubProvider({
    //   clientId: process.env.GITHUB_ID,
    //   clientSecret: process.env.GITHUB_SECRET,
    // }),
  ],

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      try {
        if (!user?.email) {
          return false;
        }
const isExit = await connect("users").findOne({
  $or: [
          { email: user.email },
          {
            provider: account?.provider,
            providerId: account?.providerAccountId,
          },
        ],
      });
        if (isExit) {
          return true;
        }



        const payload = {
          name: user.name,
          email: user.email,
          role: "user", // default role
          provider: account?.provider || "credentials",
          providerId: account?.providerAccountId || null,
          createdAt: new Date().toISOString(),
        };

        
        await connect("users").insertOne(payload);

        return true;
      } catch (error) {
        return false;
      }
    },

    // async redirect({ url, baseUrl }) {
    //   return baseUrl
    // },
    async session({ session, user, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      

      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
  },
};