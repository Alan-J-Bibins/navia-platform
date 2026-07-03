'use server';
import { register } from '@/lib/auth/actions';
import { db } from '@/lib/db';
import {
    learner,
    verbalAbility as verbalAbilityEnum,
} from '@/lib/db/schema/schema';

type VerbalAbilityEnum = (typeof verbalAbilityEnum.enumValues)[number];

export const registerLearner = async ({
    email,
    name,
    password,
    age,
    gender,
    nationality,
    sensoryTriggers,
    primaryLanguage,
    secondaryLanguage,
    functionalWordRange,
    verbalAbility,
}: {
    email: string;
    name: string;
    password: string;
    age: number;
    gender: 'male' | 'female';
    nationality: string;
    sensoryTriggers?: Record<string, string>;
    primaryLanguage: string;
    secondaryLanguage?: string | null;
    functionalWordRange: '0' | '1-20' | '21-100' | '100+';
    verbalAbility?: VerbalAbilityEnum | null;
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
        gender,
        nationality,
        primaryLanguage,
        secondaryLanguage: secondaryLanguage ?? null,
        functionalWordRange,
        sensoryTriggers: sensoryTriggers ?? null,
        verbalAbility: verbalAbility ?? null,
    });
};
