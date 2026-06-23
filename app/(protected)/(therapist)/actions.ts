"use server";
import { db } from "@/lib/db"
import { activity } from "@/lib/db/schema/schema";

export const fetchLearners = async () => {
    const result = await db.query.learner.findMany({
        with: {
            user: true
        }
    })

    console.log(result);
    return result;
}

export type LearnerWithUser = Awaited<ReturnType<typeof fetchLearners>>[number];

export const fetchLearner = async (id: string) => {
    const result = await db.query.learner.findFirst({
        where: (learner, { eq }) => eq(learner.id, id),

        with: {
            user: true
        }
    });

    console.log(result);
    return result;
};

export const createActivity = async (name: string, content: unknown) => {
    const result = await db.insert(activity).values({
        name,
        type: 'social_story',
        content,
    }).returning();

    return result[0];
};
