/**
 * Zod schemas and inferred TypeScript types for the Personal Health Plan (PHP)
 * intermediate schema. Mirrors models.py exactly.
 */
import { z } from "zod";
export declare const PatientSchema: z.ZodObject<{
    family: z.ZodString;
    given: z.ZodArray<z.ZodString, "many">;
    birth_date: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    family: string;
    given: string[];
    birth_date?: string | undefined;
}, {
    family: string;
    given: string[];
    birth_date?: string | undefined;
}>;
export declare const WbsAssessmentSchema: z.ZodObject<{
    session_date: z.ZodOptional<z.ZodString>;
    satisfied: z.ZodOptional<z.ZodNumber>;
    involved: z.ZodOptional<z.ZodNumber>;
    functioning: z.ZodOptional<z.ZodNumber>;
    average: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    session_date?: string | undefined;
    satisfied?: number | undefined;
    involved?: number | undefined;
    functioning?: number | undefined;
    average?: number | undefined;
}, {
    session_date?: string | undefined;
    satisfied?: number | undefined;
    involved?: number | undefined;
    functioning?: number | undefined;
    average?: number | undefined;
}>;
export declare const MapSchema: z.ZodString;
export declare const PromScoreSchema: z.ZodObject<{
    code: z.ZodOptional<z.ZodString>;
    system: z.ZodOptional<z.ZodString>;
    display: z.ZodString;
    value: z.ZodNumber;
    unit: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
    baseline_value: z.ZodOptional<z.ZodNumber>;
    baseline_date: z.ZodOptional<z.ZodString>;
    target_value: z.ZodOptional<z.ZodNumber>;
    target_comparator: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    value: number;
    display: string;
    code?: string | undefined;
    date?: string | undefined;
    system?: string | undefined;
    unit?: string | undefined;
    baseline_value?: number | undefined;
    baseline_date?: string | undefined;
    target_value?: number | undefined;
    target_comparator?: string | undefined;
}, {
    value: number;
    display: string;
    code?: string | undefined;
    date?: string | undefined;
    system?: string | undefined;
    unit?: string | undefined;
    baseline_value?: number | undefined;
    baseline_date?: string | undefined;
    target_value?: number | undefined;
    target_comparator?: string | undefined;
}>;
export declare const GoalSchema: z.ZodObject<{
    text: z.ZodString;
    goal_type: z.ZodDefault<z.ZodEnum<["long-term", "short-term"]>>;
    importance: z.ZodOptional<z.ZodNumber>;
    confidence: z.ZodOptional<z.ZodNumber>;
    importance_note: z.ZodOptional<z.ZodString>;
    confidence_note: z.ZodOptional<z.ZodString>;
    gas_score: z.ZodOptional<z.ZodNumber>;
    gas_patient_score: z.ZodOptional<z.ZodNumber>;
    gas_date: z.ZodOptional<z.ZodString>;
    gas_patient_date: z.ZodOptional<z.ZodString>;
    lifecycle_status: z.ZodDefault<z.ZodString>;
    start_date: z.ZodOptional<z.ZodString>;
    end_date: z.ZodOptional<z.ZodString>;
    prom_scores: z.ZodOptional<z.ZodArray<z.ZodObject<{
        code: z.ZodOptional<z.ZodString>;
        system: z.ZodOptional<z.ZodString>;
        display: z.ZodString;
        value: z.ZodNumber;
        unit: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
        baseline_value: z.ZodOptional<z.ZodNumber>;
        baseline_date: z.ZodOptional<z.ZodString>;
        target_value: z.ZodOptional<z.ZodNumber>;
        target_comparator: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        value: number;
        display: string;
        code?: string | undefined;
        date?: string | undefined;
        system?: string | undefined;
        unit?: string | undefined;
        baseline_value?: number | undefined;
        baseline_date?: string | undefined;
        target_value?: number | undefined;
        target_comparator?: string | undefined;
    }, {
        value: number;
        display: string;
        code?: string | undefined;
        date?: string | undefined;
        system?: string | undefined;
        unit?: string | undefined;
        baseline_value?: number | undefined;
        baseline_date?: string | undefined;
        target_value?: number | undefined;
        target_comparator?: string | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    text: string;
    goal_type: "long-term" | "short-term";
    lifecycle_status: string;
    importance?: number | undefined;
    confidence?: number | undefined;
    importance_note?: string | undefined;
    confidence_note?: string | undefined;
    gas_score?: number | undefined;
    gas_patient_score?: number | undefined;
    gas_date?: string | undefined;
    gas_patient_date?: string | undefined;
    start_date?: string | undefined;
    end_date?: string | undefined;
    prom_scores?: {
        value: number;
        display: string;
        code?: string | undefined;
        date?: string | undefined;
        system?: string | undefined;
        unit?: string | undefined;
        baseline_value?: number | undefined;
        baseline_date?: string | undefined;
        target_value?: number | undefined;
        target_comparator?: string | undefined;
    }[] | undefined;
}, {
    text: string;
    goal_type?: "long-term" | "short-term" | undefined;
    importance?: number | undefined;
    confidence?: number | undefined;
    importance_note?: string | undefined;
    confidence_note?: string | undefined;
    gas_score?: number | undefined;
    gas_patient_score?: number | undefined;
    gas_date?: string | undefined;
    gas_patient_date?: string | undefined;
    lifecycle_status?: string | undefined;
    start_date?: string | undefined;
    end_date?: string | undefined;
    prom_scores?: {
        value: number;
        display: string;
        code?: string | undefined;
        date?: string | undefined;
        system?: string | undefined;
        unit?: string | undefined;
        baseline_value?: number | undefined;
        baseline_date?: string | undefined;
        target_value?: number | undefined;
        target_comparator?: string | undefined;
    }[] | undefined;
}>;
export declare const PhpDataSchema: z.ZodObject<{
    patient: z.ZodOptional<z.ZodObject<{
        family: z.ZodString;
        given: z.ZodArray<z.ZodString, "many">;
        birth_date: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        family: string;
        given: string[];
        birth_date?: string | undefined;
    }, {
        family: string;
        given: string[];
        birth_date?: string | undefined;
    }>>;
    session_number: z.ZodOptional<z.ZodNumber>;
    session_date: z.ZodOptional<z.ZodString>;
    map: z.ZodOptional<z.ZodString>;
    values: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    vision: z.ZodOptional<z.ZodString>;
    strengths: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    wbs: z.ZodOptional<z.ZodObject<{
        session_date: z.ZodOptional<z.ZodString>;
        satisfied: z.ZodOptional<z.ZodNumber>;
        involved: z.ZodOptional<z.ZodNumber>;
        functioning: z.ZodOptional<z.ZodNumber>;
        average: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        session_date?: string | undefined;
        satisfied?: number | undefined;
        involved?: number | undefined;
        functioning?: number | undefined;
        average?: number | undefined;
    }, {
        session_date?: string | undefined;
        satisfied?: number | undefined;
        involved?: number | undefined;
        functioning?: number | undefined;
        average?: number | undefined;
    }>>;
    goals: z.ZodDefault<z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        goal_type: z.ZodDefault<z.ZodEnum<["long-term", "short-term"]>>;
        importance: z.ZodOptional<z.ZodNumber>;
        confidence: z.ZodOptional<z.ZodNumber>;
        importance_note: z.ZodOptional<z.ZodString>;
        confidence_note: z.ZodOptional<z.ZodString>;
        gas_score: z.ZodOptional<z.ZodNumber>;
        gas_patient_score: z.ZodOptional<z.ZodNumber>;
        gas_date: z.ZodOptional<z.ZodString>;
        gas_patient_date: z.ZodOptional<z.ZodString>;
        lifecycle_status: z.ZodDefault<z.ZodString>;
        start_date: z.ZodOptional<z.ZodString>;
        end_date: z.ZodOptional<z.ZodString>;
        prom_scores: z.ZodOptional<z.ZodArray<z.ZodObject<{
            code: z.ZodOptional<z.ZodString>;
            system: z.ZodOptional<z.ZodString>;
            display: z.ZodString;
            value: z.ZodNumber;
            unit: z.ZodOptional<z.ZodString>;
            date: z.ZodOptional<z.ZodString>;
            baseline_value: z.ZodOptional<z.ZodNumber>;
            baseline_date: z.ZodOptional<z.ZodString>;
            target_value: z.ZodOptional<z.ZodNumber>;
            target_comparator: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }, {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        text: string;
        goal_type: "long-term" | "short-term";
        lifecycle_status: string;
        importance?: number | undefined;
        confidence?: number | undefined;
        importance_note?: string | undefined;
        confidence_note?: string | undefined;
        gas_score?: number | undefined;
        gas_patient_score?: number | undefined;
        gas_date?: string | undefined;
        gas_patient_date?: string | undefined;
        start_date?: string | undefined;
        end_date?: string | undefined;
        prom_scores?: {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }[] | undefined;
    }, {
        text: string;
        goal_type?: "long-term" | "short-term" | undefined;
        importance?: number | undefined;
        confidence?: number | undefined;
        importance_note?: string | undefined;
        confidence_note?: string | undefined;
        gas_score?: number | undefined;
        gas_patient_score?: number | undefined;
        gas_date?: string | undefined;
        gas_patient_date?: string | undefined;
        lifecycle_status?: string | undefined;
        start_date?: string | undefined;
        end_date?: string | undefined;
        prom_scores?: {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }[] | undefined;
    }>, "many">>;
    is_final_session: z.ZodDefault<z.ZodBoolean>;
    discharge_plan: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    values: string[];
    strengths: string[];
    goals: {
        text: string;
        goal_type: "long-term" | "short-term";
        lifecycle_status: string;
        importance?: number | undefined;
        confidence?: number | undefined;
        importance_note?: string | undefined;
        confidence_note?: string | undefined;
        gas_score?: number | undefined;
        gas_patient_score?: number | undefined;
        gas_date?: string | undefined;
        gas_patient_date?: string | undefined;
        start_date?: string | undefined;
        end_date?: string | undefined;
        prom_scores?: {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }[] | undefined;
    }[];
    is_final_session: boolean;
    map?: string | undefined;
    session_date?: string | undefined;
    patient?: {
        family: string;
        given: string[];
        birth_date?: string | undefined;
    } | undefined;
    session_number?: number | undefined;
    vision?: string | undefined;
    wbs?: {
        session_date?: string | undefined;
        satisfied?: number | undefined;
        involved?: number | undefined;
        functioning?: number | undefined;
        average?: number | undefined;
    } | undefined;
    discharge_plan?: string | undefined;
}, {
    map?: string | undefined;
    values?: string[] | undefined;
    session_date?: string | undefined;
    patient?: {
        family: string;
        given: string[];
        birth_date?: string | undefined;
    } | undefined;
    session_number?: number | undefined;
    vision?: string | undefined;
    strengths?: string[] | undefined;
    wbs?: {
        session_date?: string | undefined;
        satisfied?: number | undefined;
        involved?: number | undefined;
        functioning?: number | undefined;
        average?: number | undefined;
    } | undefined;
    goals?: {
        text: string;
        goal_type?: "long-term" | "short-term" | undefined;
        importance?: number | undefined;
        confidence?: number | undefined;
        importance_note?: string | undefined;
        confidence_note?: string | undefined;
        gas_score?: number | undefined;
        gas_patient_score?: number | undefined;
        gas_date?: string | undefined;
        gas_patient_date?: string | undefined;
        lifecycle_status?: string | undefined;
        start_date?: string | undefined;
        end_date?: string | undefined;
        prom_scores?: {
            value: number;
            display: string;
            code?: string | undefined;
            date?: string | undefined;
            system?: string | undefined;
            unit?: string | undefined;
            baseline_value?: number | undefined;
            baseline_date?: string | undefined;
            target_value?: number | undefined;
            target_comparator?: string | undefined;
        }[] | undefined;
    }[] | undefined;
    is_final_session?: boolean | undefined;
    discharge_plan?: string | undefined;
}>;
/**
 * Goal Attainment Scaling (GAS) levels → LOINC answer list LL6900-6, as bound by the
 * PCO IG `pco-gas-score-observation` profile (valueCodeableConcept, required binding).
 */
export declare const GAS_LEVELS: Record<number, {
    code: string;
    display: string;
}>;
/**
 * LOINC codes for GAS follow-up score observations (PCO ValueSet goal-attainment-scaling-score).
 * Coaching notes always carry the coach's rating; a Veteran rating only arrives via FHIR data.
 */
export declare const GAS_FOLLOWUP_CODES: {
    readonly practitioner: {
        readonly code: "107333-7";
        readonly display: "Practitioner follow-up goal attainment scaling score";
    };
    readonly patient: {
        readonly code: "107334-5";
        readonly display: "Patient follow-up goal attainment scaling score";
    };
};
/** Format a GAS level for display, e.g. "+1 (Better than expected)". */
export declare function formatGasScore(score: number): string;
export type Patient = z.infer<typeof PatientSchema>;
export type WbsAssessment = z.infer<typeof WbsAssessmentSchema>;
export type Goal = z.infer<typeof GoalSchema>;
export type PromScore = z.infer<typeof PromScoreSchema>;
export type PhpData = z.infer<typeof PhpDataSchema>;
