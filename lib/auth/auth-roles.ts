import { createAccessControl } from 'better-auth/plugins/access';

export const statement = {
    user: [
        'create',
        'list',
        'set-role',
        'ban',
        'impersonate',
        'delete',
        'set-password',
        'get',
        'update',
    ],
    session: ['list', 'revoke', 'delete'],
} as const;

export const ac = createAccessControl(statement);

export const roles = {
    therapist: ac.newRole({
        user: ['create', 'list', 'update', 'get'],
        session: ['list'],
    }),
    learner: ac.newRole({
        user: ['get'],
        session: ['list'],
    }),
};

export type UserRole = keyof typeof roles;
