import {
    check,
    integer,
    jsonb,
    pgEnum,
    pgTable,
    text,
    timestamp,
} from 'drizzle-orm/pg-core';
import { cuid2 } from 'drizzle-cuid2/postgres';
import { user } from './auth-schema';
import { relations, sql } from 'drizzle-orm';

export const verbalAbility = pgEnum('verbal_ability', [
    'non-verbal',
    'minimal-verbal',
    'verbal',
    'fluent',
]);

export const learner = pgTable(
    'learner',
    {
        id: cuid2('id').defaultRandom().primaryKey(),
        userId: cuid2('user_id').references(() => user.id, {
            onDelete: 'no action',
        }),
        age: integer('age').notNull(),
        gender: text('gender', { enum: ['male', 'female'] }).notNull(),
        nationality: text('nationality').notNull(),
        sensoryTriggers: jsonb('sensory_triggers'),
        sensoryProfile: jsonb('sensory_profile'),
        sensoryPreferences: jsonb('sensory_preferences'),
        primaryLanguage: text('primary_language').notNull(),
        secondaryLanguage: text('secondary_language'),
        functionalWordRange: text('functional_word_range', {
            enum: ['0', '1-20', '21-100', '100+'],
        }).notNull(),
        verbalAbility: verbalAbility(),
    },
    (table) => [check('age_check', sql`${table.age} > 2`)],
);

export const activityType = pgEnum('activity_type', [
    'social_story',
    'video_modelling',
]);

export const activity = pgTable('activity', {
    id: cuid2('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    type: activityType(),
    createdBy: cuid2('created_by').references(() => user.id, {
        onDelete: 'no action',
    }),
    content: jsonb('content').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp('updated_at', {
        withTimezone: true,
        mode: 'date',
    }).$onUpdate(() => new Date()),
});

export const activityStatus = pgEnum('activity_status', [
    'pending',
    'in_progress',
    'completed',
]);

export const assignedActivity = pgTable('assigned_activity', {
    id: cuid2('id').defaultRandom().primaryKey(),
    activityId: cuid2('activity_id').references(() => activity.id, {
        onDelete: 'cascade',
    }),
    activityStatus: activityStatus(),
    learnerId: cuid2('learner_id').references(() => learner.id, {
        onDelete: 'no action',
    }),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp('updated_at', {
        withTimezone: true,
        mode: 'date',
    }).$onUpdate(() => new Date()),
});

export const activityRelations = relations(activity, ({ one }) => ({
    createdByUser: one(user, {
        fields: [activity.createdBy],
        references: [user.id],
    }),
}));

export const assignedActivityRelations = relations(
    assignedActivity,
    ({ one }) => ({
        activity: one(activity, {
            fields: [assignedActivity.activityId],
            references: [activity.id],
        }),
        learner: one(learner, {
            fields: [assignedActivity.learnerId],
            references: [learner.id],
        }),
    }),
);

export const learnerRelations = relations(learner, ({ one, many }) => ({
    user: one(user, {
        fields: [learner.userId],
        references: [user.id],
    }),
    assignedActivities: many(assignedActivity),
}));
