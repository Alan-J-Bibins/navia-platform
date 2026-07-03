'use server';
import { getSession } from '@/lib/auth/actions';
import { db } from '@/lib/db';
import { activity } from '@/lib/db/schema/schema';
import { eq } from 'drizzle-orm';

export const fetchLearners = async () => {
    const result = await db.query.learner.findMany({
        with: {
            user: true,
        },
    });

    console.log(result);
    return result;
};

export type LearnerWithUser = Awaited<ReturnType<typeof fetchLearners>>[number];

export const fetchLearner = async (id: string) => {
    const result = await db.query.learner.findFirst({
        where: (learner, { eq }) => eq(learner.id, id),

        with: {
            user: true,
        },
    });

    console.log(result);
    return result;
};

export const createActivity = async (name: string, content: unknown) => {
    const session = await getSession();
    const result = await db
        .insert(activity)
        .values({
            name,
            createdBy: session?.user.id,
            type: 'social_story',
            content,
        })
        .returning();

    return result[0];
};

export const fetchActivity = async (id: string) => {
    const result = await db.query.activity.findFirst({
        where: (activity, { eq }) => eq(activity.id, id),
    });

    return result;
};

export const fetchActivities = async () => {
    const result = await db.query.activity.findMany({
        with: {
            createdByUser: true,
        },
    });

    return result;
};

export const deleteActivity = async (id: string) => {
    const result = await db
        .delete(activity)
        .where(eq(activity.id, id))
        .returning();

    return result[0];
};

export const updateActivity = async (id: string, content: unknown) => {
    const result = await db
        .update(activity)
        .set({ content: content })
        .where(eq(activity.id, id))
        .returning();

    return result[0];
};
