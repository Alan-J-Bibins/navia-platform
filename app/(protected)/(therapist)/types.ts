export type QualitativeMatrix = {
    goal_alignment: number;
    structural_cohesion: number;
    literal_precision: number;
    social_rationale: number;
};

export type Tier1Result = {
    second_person_pronouns: boolean;
    absolute_constraints: boolean;
    sentence_ratio_criteria: boolean;
    /** -1.0 means "∞ (0 Coaching)" — a perfect score with no coaching sentences */
    story_rating: number;
    tier1_passed: boolean;
    failure_reasons: string[];
};

export type Tier2Result = {
    flesch_kincaid_grade: number;
    first_readability_index: number;
    max_sentence_length: number;
    negation_density: number;
    passive_voice_count: number;
    pronoun_noun_ratio: number;
    passed_all_guardrails: boolean;
    failure_reasons: string[];
};

export type Tier3Result = {
    qualitative_reviews: QualitativeMatrix | null;
    constructive_feedback: string[];
    tier3_passed: boolean | null;
    error: string | null;
};

export type EvaluationReportResponse = {
    tier1: Tier1Result | null;
    tier2: Tier2Result | null;
    tier3: Tier3Result | null;
    /** True if all *evaluated* tiers passed. Disabled tiers are excluded. */
    overall_passed: boolean;
};

export type EvaluationMetrics = {
    second_person_pronouns: boolean;
    absolute_constraints: boolean;
    sentence_ratio_criteria: boolean;
    passed_all_guardrails: boolean;
    goal_alignment: number | null;
    structural_cohesion: number | null;
    celebratory_framing: number | null;
    contextual_rationale: number | null;
}
