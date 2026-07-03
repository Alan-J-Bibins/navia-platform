'use server';

import { headers } from 'next/headers';
import { auth } from '.';
import { UserRole } from './auth-roles';

export const signIn = async ({
    email,
    password,
}: {
    email: string;
    password: string;
}) => {
    await auth.api.signInEmail({
        body: {
            email: email,
            password: password,
        },
    });
};

export const register = async ({
    email,
    name,
    password,
    type,
}: {
    email: string;
    name: string;
    password: string;
    type: UserRole;
}) => {
    return await auth.api.createUser({
        body: {
            email: email,
            name: name,
            password: password,
            role: type,
        },
    });
};

export const signOut = async () => {
    await auth.api.signOut({
        headers: await headers(),
    });
};

export const getUser = async ({ id }: { id: string }) => {
    return await auth.api.getUser({
        query: {
            id: id,
        },
        headers: await headers(),
    });
};

export const getSession = async () => {
    return await auth.api.getSession({
        headers: await headers(),
    });
};
