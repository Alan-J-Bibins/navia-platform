"use server";
import { register } from "@/lib/auth/actions";
import { db } from "@/lib/db";
import { learner, verbalAbility as verbalAbilityEnum } from "@/lib/db/schema/schema";

type VerbalAbilityEnum = (typeof verbalAbilityEnum.enumValues)[number]

export const registerLearner = async ({
    email,
    name,
    password,
    age,
    sensoryTriggers,
    verbalAbility,
}: {
    email: string;
    name: string;
    password: string;
    age: number;
    sensoryTriggers?: Record<string, unknown>;
    verbalAbility?: VerbalAbilityEnum
}) => {

    const createdUser = await register({
        email,
        name,
        password,
        type: 'learner',
    });

    await db.insert(learner).values({
        userId: createdUser.user.id,
        age,
        sensoryTriggers: sensoryTriggers ?? null,
        verbalAbility: verbalAbility ?? null,
    });
};
