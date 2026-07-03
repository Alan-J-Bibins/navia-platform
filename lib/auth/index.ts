import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/lib/db';
import { createId } from '@paralleldrive/cuid2';
import * as schema from '../db/schema/auth-schema';
import { nextCookies } from 'better-auth/next-js';
import { admin } from 'better-auth/plugins';
import { ac, roles } from './auth-roles';

export const auth = betterAuth({
    plugins: [
        admin({
            ac: ac,
            roles: roles,
            adminRoles: ['therapist'],
        }),
        nextCookies(),
    ],
    database: drizzleAdapter(db, {
        provider: 'pg',
        schema: schema,
    }),
    emailAndPassword: {
        enabled: true,
    },
    advanced: {
        database: {
            generateId: () => createId(),
        },
    },
});
