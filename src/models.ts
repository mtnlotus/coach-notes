/**
 * Zod schemas and inferred TypeScript types for the Personal Health Plan (PHP)
 * intermediate schema. Mirrors models.py exactly.
 */

import { z } from "zod";

export const PatientSchema = z.object({
  family: z.string(),
  given: z.array(z.string()),
  birth_date: z.string().optional(), // YYYY-MM-DD
});

export const WbsAssessmentSchema = z.object({
  session_date: z.string().optional(), // YYYY-MM-DD
  satisfied: z.number().int().optional(),   // Q1: Fully satisfied (0-10)
  involved: z.number().int().optional(),    // Q2: Regularly involved (0-10)
  functioning: z.number().int().optional(), // Q3: Functioning best (0-10)
  average: z.number().optional(),
});

// MAP (Mission, Aspiration, Purpose) — full text, may contain line breaks
export const MapSchema = z.string();

// PCO PROM score for a goal: one per outcome measure (e.g. LOINC 70274-6 GAD-7 total score)
export const PromScoreSchema = z.object({
  code: z.string().optional(),           // measure code, e.g. "70274-6"
  system: z.string().optional(),         // measure code system, e.g. "http://loinc.org"
  display: z.string(),                   // measure name
  value: z.number(),                     // most recent score
  unit: z.string().optional(),           // e.g. "score"
  date: z.string().optional(),           // YYYY-MM-DD the most recent score was recorded
  baseline_value: z.number().optional(), // earliest score, when there is more than one
  baseline_date: z.string().optional(),  // YYYY-MM-DD of the baseline score
  target_value: z.number().optional(),   // Goal.target.detailQuantity.value for this measure
  target_comparator: z.string().optional(), // Goal.target.detailQuantity.comparator: "<" | "<=" | ">=" | ">"
});

export const GoalSchema = z.object({
  text: z.string(),
  goal_type: z.enum(["long-term", "short-term"]).default("long-term"),
  importance: z.number().int().optional(), // most recent readiness ruler value
  confidence: z.number().int().optional(), // most recent readiness ruler value
  importance_note: z.string().optional(),  // readiness ruler importance rationale
  confidence_note: z.string().optional(),  // readiness ruler confidence rationale
  gas_score: z.number().int().min(-2).max(2).optional(),         // GAS level (-2..+2) rated by coach/practitioner, most recent
  gas_patient_score: z.number().int().min(-2).max(2).optional(), // GAS level (-2..+2) rated by the Veteran, most recent (FHIR input only)
  gas_date: z.string().optional(),         // YYYY-MM-DD the coach's gas_score was recorded
  gas_patient_date: z.string().optional(), // YYYY-MM-DD the Veteran's gas_patient_score was recorded
  lifecycle_status: z.string().default("active"), // "active" | "completed" | "cancelled"
  start_date: z.string().optional(),       // YYYY-MM-DD
  end_date: z.string().optional(),         // YYYY-MM-DD
  prom_scores: z.array(PromScoreSchema).optional(), // PROM outcome measures (FHIR input only)
});

export const PhpDataSchema = z.object({
  patient: PatientSchema.optional(),
  session_number: z.number().int().optional(), // session number from note heading
  session_date: z.string().optional(),         // YYYY-MM-DD date of this note
  map: MapSchema.optional(),                // Mission, Aspiration, Purpose full text
  values: z.array(z.string()).default([]),
  vision: z.string().optional(),
  strengths: z.array(z.string()).default([]),
  wbs: WbsAssessmentSchema.optional(),      // most recent WBS scores
  goals: z.array(GoalSchema).default([]),
  is_final_session: z.boolean().default(false),
  discharge_plan: z.string().optional(),
});

/**
 * Goal Attainment Scaling (GAS) levels → LOINC answer list LL6900-6, as bound by the
 * PCO IG `pco-gas-score-observation` profile (valueCodeableConcept, required binding).
 */
export const GAS_LEVELS: Record<number, { code: string; display: string }> = {
  2: { code: "LA34479-8", display: "Much better than expected" },
  1: { code: "LA34480-6", display: "Better than expected" },
  0: { code: "LA34481-4", display: "Expected outcome" },
  [-1]: { code: "LA34483-0", display: "Less than expected" },
  [-2]: { code: "LA34484-8", display: "Much less than expected" },
};

/**
 * LOINC codes for GAS follow-up score observations (PCO ValueSet goal-attainment-scaling-score).
 * Coaching notes always carry the coach's rating; a Veteran rating only arrives via FHIR data.
 */
export const GAS_FOLLOWUP_CODES = {
  practitioner: { code: "107333-7", display: "Practitioner follow-up goal attainment scaling score" },
  patient: { code: "107334-5", display: "Patient follow-up goal attainment scaling score" },
} as const;

/** Format a GAS level for display, e.g. "+1 (Better than expected)". */
export function formatGasScore(score: number): string {
  const sign = score > 0 ? "+" : "";
  const display = GAS_LEVELS[score]?.display;
  return display ? `${sign}${score} (${display})` : `${sign}${score}`;
}

// Inferred TypeScript types
export type Patient = z.infer<typeof PatientSchema>;
export type WbsAssessment = z.infer<typeof WbsAssessmentSchema>;
export type Goal = z.infer<typeof GoalSchema>;
export type PromScore = z.infer<typeof PromScoreSchema>;
export type PhpData = z.infer<typeof PhpDataSchema>;
