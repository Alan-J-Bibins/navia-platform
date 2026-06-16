import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema/schema';
import * as authSchema from './schema/auth-schema';

export const db = drizzle({
    connection: process.env.DATABASE_URL!,
    schema: { ...schema, ...authSchema },
});
