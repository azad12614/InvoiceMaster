// import NextAuth from "next-auth";
// import Nodemailer from "next-auth/providers/nodemailer";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import prisma from "./db";

// export const { handlers, auth, signIn, signOut } = NextAuth({
//   adapter: PrismaAdapter(prisma),
//   providers: [
//     Nodemailer({
//       server: {
//         host: process.env.EMAIL_SERVER_HOST,
//         port: process.env.EMAIL_SERVER_PORT,
//         auth: {
//           user: process.env.EMAIL_SERVER_USER,
//           pass: process.env.EMAIL_SERVER_PASSWORD,
//         },
//       },
//       from: process.env.EMAIL_FROM,
//       maxAge: 30 * 60,
//     }),
//   ],
//   pages: {
//     verifyRequest: "/verify",
//   },
// });

import NextAuth from "next-auth";
import Nodemailer from "next-auth/providers/nodemailer";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "./db";

const customAdapter = PrismaAdapter(prisma);
customAdapter.deleteSession = async (sessionToken: string) => {
  try {
    return await prisma.session.delete({ where: { sessionToken } });
  } catch (error: unknown) {
    if (error instanceof Error && (error as any).code === "P2025") {
      return null;
    }
    throw error;
  }
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: customAdapter,
  providers: [
    Nodemailer({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
      maxAge: 30 * 60,
    }),
  ],
  pages: {
    verifyRequest: "/verify",
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user && user.id) {
        session.user.id = user.id;
      }
      return session;
    },
    async signIn({ user, email }) {
      console.log("SignIn:", { user, email });
      if (email?.verificationRequest && user.email) {
        const tokenRecord = await prisma.verificationToken.findFirst({
          where: { identifier: user.email },
        });
        if (!tokenRecord) {
          console.error("No verification token found for", user.email);
          // Allow sign-in to proceed and let NextAuth handle token creation
          return true;
        }
      }
      return true;
    },
  },
});
