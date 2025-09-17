import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { db } from './server/db';
import { user, account, session, verification } from './server/db/schema';
import { getRequestEvent } from '$app/server';
import { username } from 'better-auth/plugins';
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: user,
      account: account,
      session: session,
      verification: verification
    }
  }),
  plugins: [sveltekitCookies(getRequestEvent), username()],
  emailAndPassword: {
    enabled: true
  }
});
