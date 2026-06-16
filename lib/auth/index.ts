import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/lib/db';
import { createId } from '@paralleldrive/cuid2';
import * as schema from '../db/schema/auth-schema';
import { nextCookies } from 'better-auth/next-js';

export const auth = betterAuth({
    plugins: [nextCookies()],
    database: drizzleAdapter(db, {
        provider: 'pg',
        schema: schema,
    }),
    emailAndPassword: {
        enabled: true,
    },
    user: {
        additionalFields: {
            type: {
                type: ['learner', 'therapist'],
                required: true,
                defaultValue: 'learner',
                input: true,
            },
        },
    },
    advanced: {
        database: {
            generateId: () => createId(),
        },
    },
});
