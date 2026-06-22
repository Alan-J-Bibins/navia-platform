import { db } from "@/lib/db"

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
