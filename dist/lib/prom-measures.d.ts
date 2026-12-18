/**
 * Patient-Reported Outcome Measure (PROM) score codes from the PCO IG ValueSet
 * `prom-target-measures` (http://hl7.org/fhir/us/pco/ValueSet/prom-target-measures), bound
 * (extensible) to `pco-prom-score-observation` Observation.code and `pco-prom-goal-profile`
 * Goal.target.measure. `display` is the value set's display; `short` is a human-readable name
 * for the dashboard and PDF, e.g. "GAD-7" or "PROMIS-10 Global Health, GMH".
 */
export declare const PROM_VALUE_SET = "http://hl7.org/fhir/us/pco/ValueSet/prom-target-measures";
export declare const PROM_SYSTEM = "http://loinc.org";
export interface PromMeasure {
    code: string;
    display: string;
    short: string;
    /** Other names a coach may write in a note, beyond `short` and `display`. */
    aliases?: string[];
}
export declare const PROM_MEASURES: readonly PromMeasure[];
/** The PCO value set measure for a LOINC code, if it is in the value set. */
export declare function promMeasureByCode(code: string | undefined): PromMeasure | undefined;
/**
 * The PCO value set measure a coach's note names, e.g. "GAD-7", "gad 7", "PHQ9" or
 * "PROMIS Anxiety"; undefined when the name is not one of the value set's measures.
 */
export declare function promMeasureByName(name: string): PromMeasure | undefined;
/**
 * A short, human-readable name for a PROM score: the value set's short name for its code,
 * else its display without LOINC's trailing "[...]" method bracket.
 */
export declare function promShortName(score: {
    code?: string;
    display: string;
}): string;
