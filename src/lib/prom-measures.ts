/**
 * Patient-Reported Outcome Measure (PROM) score codes from the PCO IG ValueSet
 * `prom-target-measures` (http://hl7.org/fhir/us/pco/ValueSet/prom-target-measures), bound
 * (extensible) to `pco-prom-score-observation` Observation.code and `pco-prom-goal-profile`
 * Goal.target.measure. `display` is the value set's display; `short` is a human-readable name
 * for the dashboard and PDF, e.g. "GAD-7" or "PROMIS-10 Global Health, GMH".
 */

export const PROM_VALUE_SET = "http://hl7.org/fhir/us/pco/ValueSet/prom-target-measures";
export const PROM_SYSTEM = "http://loinc.org";

export interface PromMeasure {
  code: string;
  display: string;
  short: string;
  /** Other names a coach may write in a note, beyond `short` and `display`. */
  aliases?: string[];
}

export const PROM_MEASURES: readonly PromMeasure[] = [
  { code: "70274-6", display: "Generalized anxiety disorder 7 item (GAD-7) total score", short: "GAD-7" },
  { code: "44261-6", display: "Patient health questionnaire 9 item (PHQ-9) total score", short: "PHQ-9" },
  { code: "77854-8", display: "PROMIS Ability to Participate in Social Roles and Activities - Short Form v2.0 - 8a", short: "PROMIS Ability to Participate in Social Roles" },
  { code: "77848-0", display: "PROMIS Alcohol Use - Short Form v1.0 - 7a", short: "PROMIS Alcohol Use" },
  { code: "89921-1", display: "PROMIS Anger - Short Form v1.1 -  (5a)", short: "PROMIS Anger" },
  { code: "77862-1", display: "PROMIS Anxiety Short Form 7a", short: "PROMIS Anxiety" },
  { code: "81531-6", display: "PROMIS Cognitive Function - Short Form v2.0 - 8a", short: "PROMIS Cognitive Function" },
  { code: "71965-8", display: "PROMIS Depression", short: "PROMIS Depression" },
  { code: "92149-4", display: "PROMIS Dyspnea Severity - Short Form v1.0 - 10a", short: "PROMIS Dyspnea Severity" },
  { code: "77864-7", display: "PROMIS Fatigue - Short Form v1.0 - 7a", short: "PROMIS Fatigue" },
  { code: "77851-4", display: "PROMIS Informational Support - Short Form v2.0 - 8a", short: "PROMIS Informational Support" },
  { code: "77850-6", display: "PROMIS Instrumental Support- Short Form v2.0 - 8a", short: "PROMIS Instrumental Support" },
  { code: "91614-8", display: "PROMIS Mobility Item Bank v2.1", short: "PROMIS Mobility" },
  { code: "77856-3", display: "PROMIS Pain behavior – v1.0 - 7a", short: "PROMIS Pain Behavior" },
  { code: "77865-4", display: "PROMIS - Pain Interference - Short Form v1.0 - 6a", short: "PROMIS Pain Interference" },
  { code: "91721-1", display: "PROMIS Physical Function - Short Form v2.0 - 10a", short: "PROMIS Physical Function" },
  { code: "77855-5", display: "PROMIS Satisfaction with Participation in Social Roles - Short Form v1.0 - 8a", short: "PROMIS Satisfaction with Social Roles" },
  { code: "92391-2", display: "PROMIS Self-Efficacy for Managing Daily Activities - Short Form v1.0 - 8a", short: "PROMIS Self-Efficacy: Daily Activities" },
  { code: "92329-2", display: "PROMIS Self-Efficacy for Managing Emotions - Short Form v1.0 - 8a", short: "PROMIS Self-Efficacy: Emotions" },
  { code: "92418-3", display: "PROMIS Self-Efficacy for Managing Medications and Treatments - Short Form v1.0 - 8a", short: "PROMIS Self-Efficacy: Medications and Treatments" },
  { code: "92448-0", display: "PROMIS Self-Efficacy for Managing Symptoms - Short Form v1.0 - 8a", short: "PROMIS Self-Efficacy: Symptoms" },
  { code: "77859-7", display: "PROMIS Sleep-Related Impairment - Short Form v1.0 - 8a", short: "PROMIS Sleep-Related Impairment" },
  { code: "92266-6", display: "PROMIS Smoking: Negative Health Expectancies for All Smokers – Short Form v1.0 - 6a", short: "PROMIS Smoking: Negative Health Expectancies" },
  { code: "92305-2", display: "PROMIS Smoking: Nicotine Dependence for All Smokers – Short Form v1.0 - 8a", short: "PROMIS Smoking: Nicotine Dependence" },
  { code: "77849-8", display: "PROMIS Social Isolation - Short Form v2.0 - 8a", short: "PROMIS Social Isolation" },
  { code: "92213-8", display: "PROMIS_ Smoking: Coping Expectancies for All Smokers – Short Form v1.0 - 4a", short: "PROMIS Smoking: Coping Expectancies" },
  { code: "89676-1", display: "PROMIS cancer fatigue - version 1.0 T-score", short: "PROMIS Cancer Fatigue" },
  { code: "71969-0", display: "PROMIS-10 Global Health, GMH, T score", short: "PROMIS-10 Global Health, GMH", aliases: ["PROMIS-10 GMH", "PROMIS Global Mental Health"] },
  { code: "71971-6", display: "PROMIS-10 Global Health, GPH, T score", short: "PROMIS-10 Global Health, GPH", aliases: ["PROMIS-10 GPH", "PROMIS Global Physical Health"] },
  { code: "71955-9", display: "PROMIS-29 Sleep Disturbance, T score", short: "PROMIS-29 Sleep Disturbance" },
  { code: "71957-5", display: "PROMIS-29 Satisfaction with Participation in Social Roles, T score", short: "PROMIS-29 Satisfaction with Social Roles" },
  { code: "71959-1", display: "PROMIS-29 Physical Function, T score", short: "PROMIS-29 Physical Function" },
  { code: "71961-7", display: "PROMIS-29 Pain Interference, T score", short: "PROMIS-29 Pain Interference" },
  { code: "71963-3", display: "PROMIS-29 Fatigue, T score", short: "PROMIS-29 Fatigue" },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const BY_CODE = new Map(PROM_MEASURES.map((m) => [m.code, m]));
const BY_NAME = new Map<string, PromMeasure>();
for (const m of PROM_MEASURES) {
  for (const name of [m.short, m.display, ...(m.aliases ?? [])]) BY_NAME.set(norm(name), m);
}

/** The PCO value set measure for a LOINC code, if it is in the value set. */
export function promMeasureByCode(code: string | undefined): PromMeasure | undefined {
  return code ? BY_CODE.get(code) : undefined;
}

/**
 * The PCO value set measure a coach's note names, e.g. "GAD-7", "gad 7", "PHQ9" or
 * "PROMIS Anxiety"; undefined when the name is not one of the value set's measures.
 */
export function promMeasureByName(name: string): PromMeasure | undefined {
  return BY_NAME.get(norm(name));
}

/**
 * A short, human-readable name for a PROM score: the value set's short name for its code,
 * else its display without LOINC's trailing "[...]" method bracket.
 */
export function promShortName(score: { code?: string; display: string }): string {
  return (
    promMeasureByCode(score.code)?.short ??
    score.display.replace(/\s*\[[^\]]*\]\s*$/, "").trim()
  );
}
