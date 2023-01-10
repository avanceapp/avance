import NextAuth, { AuthOptions } from "next-auth"
import StravaProvider from "next-auth/providers/strava"
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "database/client";

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    StravaProvider({
      clientId: process.env.NEXT_PUBLIC_STRAVA_CLIENT_ID || "",
      clientSecret: process.env.STRAVA_CLIENT_SECRET || "",
      profile(profile) {
        return {
          id: profile.id,
          name: `${profile.firstname} ${profile.lastname}`,
          email: null,
          image: profile.profile,
        }
      },
      token: {
        async request({ client, params, checks, provider }) {
          /*
            Only keep the data we need for sign in.
            We would need to change the Prisma schema
            to store any extraneous data.
          */
          const { token_type, expires_at, refresh_token, access_token } = await client.oauthCallback(provider.callbackUrl, params, checks)
          return {
            tokens: {
              token_type, expires_at, refresh_token, access_token
            }
          }
        },
      },
      allowDangerousEmailAccountLinking: true
    }),
  ],
}

export default NextAuth(authOptions)
