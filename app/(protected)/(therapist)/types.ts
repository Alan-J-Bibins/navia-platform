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
    comprehensive_report?: ComprehensiveReport;
}

export type ComprehensiveReport = {
    tier1_factors: Tier1Factors;
    tier2_factors: Tier2Factors;
    tier3_factors: Tier3Factors;
    annotated_sentences: AnnotatedSentence[];
}

export type Tier1Factors = {
    second_person_pronouns: FactorResult<boolean>;
    absolute_constraints: FactorResult<boolean>;
    sentence_ratio_criteria: FactorResult<string>;
    sentence_type_criteria: FactorResult<string>;
}

export type Tier2Factors = {
    flesch_kincaid_grade: FactorResult<number>;
    first_readability_index: FactorResult<number>;
    max_sentence_length: FactorResult<number>;
    negation_density: FactorResult<number>;
    passive_voice_count: FactorResult<number>;
    pronoun_noun_ratio: FactorResult<number>;
}

export type Tier3Factors = {
    goal_alignment: FactorResult<string>;
    structural_cohesion: FactorResult<string>;
    celebratory_framing: FactorResult<string>;
    contextual_rationale: FactorResult<string>;
}

export type FactorResult<T> = {
    passed: boolean;
    score: T;
    threshold?: string | null;
    explanation: string;
}

export type AnnotatedSentence = {
    id: number;
    text: string;
    type: 'Descriptive' | 'Coaching' | 'Invalid';
}
