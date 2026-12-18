/**
 * FHIR R4 bundle builder. Assembles a PCO IG collection Bundle from PhpData.
 * Mirrors generate_fhir.py resource builders.
 */
import { GAS_FOLLOWUP_CODES, GAS_LEVELS } from "../models.js";
// ---------------------------------------------------------------------------
// Code system constants (from fhir-templates/fhir-bundle.json)
// ---------------------------------------------------------------------------
const SNOMED_SYSTEM = "http://snomed.info/sct";
const WHAT_MATTERS_CODE = "247751003"; // temporary — LOINC TBD
const WBS_SYSTEM = "http://mtnlotus.com/fhir/whole-health-cards/CodeSystem/well-being-signs";
const WBS_PANEL_CODE = "well-being-signs";
const PCO_READINESS_SYSTEM = "http://hl7.org/fhir/us/pco/CodeSystem/readiness-assessment-concepts-temporary";
const PCO_GAS_GOAL_PROFILE = "http://hl7.org/fhir/us/pco/StructureDefinition/pco-gas-goal-profile";
const PCO_READINESS_PROFILE = "http://hl7.org/fhir/us/pco/StructureDefinition/pco-readiness-assessment";
const PCO_GAS_SCORE_PROFILE = "http://hl7.org/fhir/us/pco/StructureDefinition/pco-gas-score-observation";
const PCO_PROM_GOAL_PROFILE = "http://hl7.org/fhir/us/pco/StructureDefinition/pco-prom-goal-profile";
const PCO_PROM_SCORE_PROFILE = "http://hl7.org/fhir/us/pco/StructureDefinition/pco-prom-score-observation";
const UCUM_SYSTEM = "http://unitsofmeasure.org";
const LOINC_SYSTEM = "http://loinc.org";
const OBSERVATION_CATEGORY_SYSTEM = "http://terminology.hl7.org/CodeSystem/observation-category";
// Every Observation in the bundle carries the survey category (assessment/questionnaire-derived).
const SURVEY_CATEGORY = {
    coding: [{ system: OBSERVATION_CATEGORY_SYSTEM, code: "survey", display: "Survey" }],
};
const US_CORE_CATEGORY_SYSTEM = "http://hl7.org/fhir/us/core/CodeSystem/us-core-category";
const GOAL_TYPE_SYSTEM = "http://mtnlotus.com/fhir/whole-health-cards/CodeSystem/goal-type";
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function ref(resourceIndex) {
    return { reference: `resource:${resourceIndex}` };
}
export function toDatetime(dateStr) {
    // If it looks like a plain date (YYYY-MM-DD), convert to UTC datetime string
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return `${dateStr}T00:00:00Z`;
    }
    return dateStr; // already a datetime; pass through
}
// ---------------------------------------------------------------------------
// Resource builders
// ---------------------------------------------------------------------------
function buildPatient(php) {
    const resource = { resourceType: "Patient" };
    if (php.patient) {
        const name = {};
        if (php.patient.family)
            name.family = php.patient.family;
        if (php.patient.given?.length)
            name.given = php.patient.given;
        if (Object.keys(name).length)
            resource.name = [name];
        if (php.patient.birth_date)
            resource.birthDate = php.patient.birth_date;
    }
    return resource;
}
function mapText(php) {
    return php.map ?? null;
}
function buildWhatMattersObs(php, patientIdx, obsDate) {
    const text = php.map?.trim() || undefined;
    if (!text)
        return null;
    const resource = {
        resourceType: "Observation",
        status: "final",
        category: [SURVEY_CATEGORY],
        code: { coding: [{ system: SNOMED_SYSTEM, code: WHAT_MATTERS_CODE }] },
        subject: ref(patientIdx),
    };
    if (obsDate)
        resource.effectiveDateTime = toDatetime(obsDate);
    resource.valueString = text;
    return resource;
}
function buildWbsObs(php, patientIdx, obsDate) {
    const wbs = php.wbs;
    if (!wbs)
        return null;
    const components = [];
    for (const [code, value] of [
        ["satisfied", wbs.satisfied],
        ["involved", wbs.involved],
        ["functioning", wbs.functioning],
    ]) {
        if (value !== undefined) {
            components.push({
                code: { coding: [{ system: WBS_SYSTEM, code }] },
                valueInteger: value,
            });
        }
    }
    const resource = {
        resourceType: "Observation",
        status: "final",
        category: [SURVEY_CATEGORY],
        code: { coding: [{ system: WBS_SYSTEM, code: WBS_PANEL_CODE }] },
        subject: ref(patientIdx),
    };
    const effective = wbs.session_date ?? obsDate;
    if (effective)
        resource.effectiveDateTime = toDatetime(effective);
    if (components.length)
        resource.component = components;
    return resource;
}
/** A PROM measure as a CodeableConcept: LOINC when in the PCO value set, else text only. */
function promMeasureCode(p) {
    return p.code
        ? { coding: [{ system: p.system ?? LOINC_SYSTEM, code: p.code, display: p.display }] }
        : { text: p.display };
}
const promMeasureKey = (p) => p.code ?? p.display.toLowerCase();
/**
 * PCO goal. A goal measured by PROMs also claims `pco-prom-goal-profile` and gets one
 * Goal.target per measure (with the target score when known); end_date is every target's dueDate.
 */
function buildGoal(goal, patientIdx, noteDate, promMeasures = goal.prom_scores ?? []) {
    const resource = {
        resourceType: "Goal",
        meta: { profile: promMeasures.length ? [PCO_GAS_GOAL_PROFILE, PCO_PROM_GOAL_PROFILE] : [PCO_GAS_GOAL_PROFILE] },
        lifecycleStatus: goal.lifecycle_status,
        description: { text: goal.text },
        subject: ref(patientIdx),
        category: [{ coding: [{ system: GOAL_TYPE_SYSTEM, code: goal.goal_type }] }],
    };
    resource.startDate = goal.start_date ?? noteDate;
    if (promMeasures.length) {
        resource.target = promMeasures.map((p) => ({
            measure: promMeasureCode(p),
            ...(p.target_value !== undefined && {
                detailQuantity: {
                    value: p.target_value,
                    ...(p.target_comparator && { comparator: p.target_comparator }),
                    unit: p.unit ?? "score",
                    system: UCUM_SYSTEM,
                    code: "1",
                },
            }),
            ...(goal.end_date && { dueDate: goal.end_date }),
        }));
    }
    else if (goal.end_date) {
        resource.target = [{ dueDate: goal.end_date }];
    }
    return resource;
}
function buildReadinessObs(goal, patientIdx, goalIdx, obsDate) {
    if (goal.importance === undefined && goal.confidence === undefined)
        return null;
    const components = [];
    if (goal.importance !== undefined) {
        components.push({
            code: { coding: [{ code: "importance", display: "Importance of change", system: PCO_READINESS_SYSTEM }] },
            valueInteger: goal.importance,
        });
    }
    if (goal.confidence !== undefined) {
        components.push({
            code: { coding: [{ code: "confidence", display: "Confidence to change", system: PCO_READINESS_SYSTEM }] },
            valueInteger: goal.confidence,
        });
    }
    const resource = {
        resourceType: "Observation",
        meta: { profile: [PCO_READINESS_PROFILE] },
        status: "final",
        category: [SURVEY_CATEGORY],
        code: { coding: [{ code: "readiness-assessment", display: "Readiness assessment", system: PCO_READINESS_SYSTEM }] },
        subject: ref(patientIdx),
        focus: [ref(goalIdx)],
    };
    if (obsDate)
        resource.effectiveDateTime = toDatetime(obsDate);
    if (components.length)
        resource.component = components;
    const annotations = [];
    if (goal.importance_note)
        annotations.push({ text: goal.importance_note });
    if (goal.confidence_note)
        annotations.push({ text: goal.confidence_note });
    if (annotations.length)
        resource.note = annotations;
    return resource;
}
/**
 * PCO `pco-gas-score-observation` — a rating of current goal attainment (+2..-2),
 * focused on the GAS Goal. `practitioner` uses Goal.gas_score (the coach's rating from the
 * note); `patient` uses Goal.gas_patient_score (Veteran's rating, present only when it came
 * from FHIR data). Returns null when that rating is absent.
 */
function buildGasScoreObs(goal, rater, patientIdx, goalIdx, obsDate) {
    const score = rater === "practitioner" ? goal.gas_score : goal.gas_patient_score;
    if (score === undefined)
        return null;
    // When the rating was recorded, if known; else the session date
    const ratedOn = (rater === "practitioner" ? goal.gas_date : goal.gas_patient_date) ?? obsDate;
    const level = GAS_LEVELS[score];
    if (!level)
        return null;
    const loinc = GAS_FOLLOWUP_CODES[rater];
    const resource = {
        resourceType: "Observation",
        meta: { profile: [PCO_GAS_SCORE_PROFILE] },
        status: "final",
        category: [
            SURVEY_CATEGORY,
            { coding: [{ system: US_CORE_CATEGORY_SYSTEM, code: "functional-status", display: "Functional Status" }] },
        ],
        code: {
            coding: [{
                    system: LOINC_SYSTEM,
                    code: loinc.code,
                    display: loinc.display,
                }],
        },
        subject: ref(patientIdx),
        focus: [ref(goalIdx)],
    };
    if (ratedOn)
        resource.effectiveDateTime = toDatetime(ratedOn);
    resource.valueCodeableConcept = {
        coding: [{ system: LOINC_SYSTEM, code: level.code, display: level.display }],
    };
    return resource;
}
/**
 * PCO `pco-prom-score-observation` — one PROM score (e.g. GAD-7 total score), patient-reported,
 * focused on the goal it measures.
 */
function buildPromScoreObs(measure, value, date, patientIdx, goalIdx) {
    const resource = {
        resourceType: "Observation",
        meta: { profile: [PCO_PROM_SCORE_PROFILE] },
        status: "final",
        category: [SURVEY_CATEGORY],
        code: promMeasureCode(measure),
        subject: ref(patientIdx),
        focus: [ref(goalIdx)],
        performer: [ref(patientIdx)],
    };
    if (date)
        resource.effectiveDateTime = toDatetime(date);
    resource.valueQuantity = { value, unit: measure.unit ?? "score", system: UCUM_SYSTEM, code: "1" };
    return resource;
}
/**
 * PROM score observations for a goal: per measure, the baseline score (when one is recorded)
 * and then the current score, each dated when recorded, else the session date.
 */
function buildPromScoreObservations(goal, patientIdx, goalIdx, obsDate) {
    return (goal.prom_scores ?? []).flatMap((p) => [
        ...(p.baseline_value !== undefined
            ? [buildPromScoreObs(p, p.baseline_value, p.baseline_date, patientIdx, goalIdx)]
            : []),
        buildPromScoreObs(p, p.value, p.date ?? obsDate, patientIdx, goalIdx),
    ]);
}
/** All GAS score observations (coach, then Veteran) for a goal in one session. */
function buildGasScoreObservations(goal, patientIdx, goalIdx, obsDate) {
    return ["practitioner", "patient"]
        .map((rater) => buildGasScoreObs(goal, rater, patientIdx, goalIdx, obsDate))
        .filter((o) => o !== null);
}
// ---------------------------------------------------------------------------
// Bundle assembler
// ---------------------------------------------------------------------------
function makeAdder(entries) {
    return function add(resource) {
        const idx = entries.length;
        if (resource !== null) {
            entries.push({ fullUrl: `resource:${idx}`, resource });
        }
        return idx;
    };
}
/** Build a bundle from a single merged PhpData (legacy / single-note path). */
export function buildBundle(php, sessionDate) {
    const entries = [];
    const add = makeAdder(entries);
    const patientIdx = add(buildPatient(php));
    add(buildWhatMattersObs(php, patientIdx, sessionDate));
    const wbsResource = buildWbsObs(php, patientIdx, sessionDate);
    if (wbsResource)
        add(wbsResource);
    for (const goal of php.goals) {
        const goalIdx = add(buildGoal(goal, patientIdx, sessionDate));
        const readiness = buildReadinessObs(goal, patientIdx, goalIdx, sessionDate);
        if (readiness)
            add(readiness);
        for (const gas of buildGasScoreObservations(goal, patientIdx, goalIdx, sessionDate))
            add(gas);
        for (const prom of buildPromScoreObservations(goal, patientIdx, goalIdx, sessionDate))
            add(prom);
    }
    return { resourceType: "Bundle", type: "collection", entry: entries };
}
/**
 * Build a bundle from an array of per-note PhpData objects (sorted by session order).
 * Includes full history: one WBS Observation per note (if present), MAP/goal resources
 * deduplicated — only the first occurrence of each unique MAP statement or goal is included.
 */
export function buildBundleFromNotes(notes, sessionDate) {
    const entries = [];
    const add = makeAdder(entries);
    // Single Patient from the first note that carries patient data
    const patientPhp = notes.find((n) => n.patient) ?? notes[0];
    const patientIdx = add(buildPatient(patientPhp));
    let seenMapKey = null;
    // Maps goal text fingerprint → the index of its Goal resource in the bundle
    const seenGoalKeys = new Map();
    // The Goal resource is emitted on first occurrence, but a PROM may first be used in a later
    // session: collect every measure used for each goal across all notes for its targets.
    const promMeasuresByGoal = new Map();
    for (const note of notes) {
        for (const goal of note.goals) {
            for (const p of goal.prom_scores ?? []) {
                const byKey = promMeasuresByGoal.get(goal.text.slice(0, 60)) ?? new Map();
                promMeasuresByGoal.set(goal.text.slice(0, 60), byKey);
                if (!byKey.has(promMeasureKey(p)))
                    byKey.set(promMeasureKey(p), p);
            }
        }
    }
    for (const note of notes) {
        // Prefer session_date parsed from the note, then WBS session_date, then CLI date
        const noteDate = note.session_date ?? note.wbs?.session_date ?? sessionDate;
        // MAP / Sense of Purpose — include only when content changes across notes
        const key = mapText(note);
        if (key && key !== seenMapKey) {
            seenMapKey = key;
            add(buildWhatMattersObs(note, patientIdx, noteDate));
        }
        // WBS — include every session that has scores
        const wbsResource = buildWbsObs(note, patientIdx, noteDate);
        if (wbsResource)
            add(wbsResource);
        // Goals — Goal resource only on first occurrence; readiness and GAS score per session;
        // action steps are added for every note that carries them so that
        // updated short-term goals for an existing long-term goal appear in history.
        for (const goal of note.goals) {
            const goalKey = goal.text.slice(0, 60);
            const existingGoalIdx = seenGoalKeys.get(goalKey);
            if (existingGoalIdx === undefined) {
                // New goal: emit Goal + readiness
                const measures = [...(promMeasuresByGoal.get(goalKey)?.values() ?? [])];
                const goalIdx = add(buildGoal(goal, patientIdx, noteDate, measures));
                seenGoalKeys.set(goalKey, goalIdx);
                const readiness = buildReadinessObs(goal, patientIdx, goalIdx, noteDate);
                if (readiness)
                    add(readiness);
                for (const gas of buildGasScoreObservations(goal, patientIdx, goalIdx, noteDate))
                    add(gas);
                for (const prom of buildPromScoreObservations(goal, patientIdx, goalIdx, noteDate))
                    add(prom);
            }
            else {
                // Existing goal: emit updated readiness referencing the original Goal resource
                const readiness = buildReadinessObs(goal, patientIdx, existingGoalIdx, noteDate);
                if (readiness)
                    add(readiness);
                // GAS scores — one per rater per session, focused on the original Goal
                for (const gas of buildGasScoreObservations(goal, patientIdx, existingGoalIdx, noteDate))
                    add(gas);
                for (const prom of buildPromScoreObservations(goal, patientIdx, existingGoalIdx, noteDate))
                    add(prom);
            }
        }
    }
    return { resourceType: "Bundle", type: "collection", entry: entries };
}
