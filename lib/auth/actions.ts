'use server';

import { auth } from '.';
import { userTypeEnum } from '../db/schema/auth-schema';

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
    type: (typeof userTypeEnum.enumValues)[number];
}) => {
    await auth.api.signUpEmail({
        body: {
            email: email,
            name: name,
            password: password,
            type: type,
        },
    });
};

export const signOut = async () => {
    await auth.api.signOut();
};
