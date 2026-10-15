import type {
  AnswerMap,
  AnswerValue,
  PracticeAreaId,
} from '@/types/legal-intake';

import {
  detectIntakeContradictions,
  evaluateBranches,
  getNextQuestions,
  getQuestionsForPracticeArea,
} from './engine';
import { getIntakeModule, practiceAreas } from './index';

export interface IntakeEngineTestResult {
  practiceAreaId: PracticeAreaId;
  totalQuestions: number;
  matchedQuestions: number;
  selectedIntents: string[];
  selectedPracticeAreas: PracticeAreaId[];
  passed: boolean;
  errors: string[];
}

export function testPracticeAreaEngine(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap = {}
): IntakeEngineTestResult {
  const errors: string[] = [];

  const questions =
    getQuestionsForPracticeArea(practiceAreaId);

  if (!questions.length) {
    errors.push(
      `No questions found for practice area: ${practiceAreaId}`
    );
  }

  const branchResult = evaluateBranches(
    practiceAreaId,
    answers
  );

  const nextQuestions = getNextQuestions(
    practiceAreaId,
    answers,
    []
  );

  for (const questionId of branchResult.questionIds) {
    const questionExists = questions.some(
      question => question.id === questionId
    );

    if (!questionExists) {
      errors.push(
        `Branch references missing question: ${questionId}`
      );
    }
  }

  for (const question of questions) {
    if (
      question.showWhen &&
      question.showWhen.conditions.length === 0
    ) {
      errors.push(
        `Question has empty showWhen conditions: ${question.id}`
      );
    }
  }

  return {
    practiceAreaId,
    totalQuestions: questions.length,
    matchedQuestions: nextQuestions.length,
    selectedIntents: branchResult.intentIds,
    selectedPracticeAreas:
      branchResult.practiceAreaIds,
    passed: errors.length === 0,
    errors,
  };
}

export function testAllPracticeAreas(
  practiceAreaIds: PracticeAreaId[]
): IntakeEngineTestResult[] {
  return practiceAreaIds.map(practiceAreaId =>
    testPracticeAreaEngine(practiceAreaId)
  );
}
export interface PracticeAreaScenarioResult {
  practiceAreaId: PracticeAreaId;
  checks: Record<'normal' | 'conditional' | 'optional-skip' | 'irrelevant-branch' | 'contradiction' | 'completion', boolean>;
  errors: string[];
  passed: boolean;
}

function seedForCondition(operator: string, value: AnswerValue | undefined): AnswerValue | undefined {
  if (operator === 'not-exists') return undefined;
  if (operator === 'not-equals') return value === true ? false : value === false ? true : 'different-answer';
  if (operator === 'exists' && value === undefined) return 'client-reported detail';
  if ((operator === 'greater-than' || operator === 'less-than') && value === undefined) return 1;
  return value;
}

function sampleAnswer(question: ReturnType<typeof getQuestionsForPracticeArea>[number]): AnswerValue {
  switch (question.responseType) {
    case 'boolean': return false;
    case 'single-choice': return question.options?.[0]?.value ?? 'unknown';
    case 'multiple-choice': return question.options?.[0] ? [question.options[0].value] : [];
    case 'number': return question.validation?.min ?? 1;
    case 'date': return '2025-01-01';
    case 'email': return 'client@example.com';
    case 'phone': return '9876543210';
    case 'file-reference': return 'client-reported-document';
    default: return question.required ? 'Client supplied details for advocate review.' : null;
  }
}

function findContradictionFixture(practiceAreaId: PracticeAreaId): AnswerMap | undefined {
  const questions = getQuestionsForPracticeArea(practiceAreaId);
  const statuses = questions.filter((question) => question.responseType === 'boolean' &&
    /notice|deadline|existing-case|proceeding|police|fir/.test(question.id));
  for (const status of statuses) {
    const key = /notice/.test(status.id) ? /notice-details/
      : /deadline/.test(status.id) ? /deadline-(details|date)/
      : /case|proceeding/.test(status.id) ? /(case|proceeding)-details/
      : /(police|fir)-details/;
    const details = questions.find((question) => key.test(question.id));
    if (details) return { [status.id]: false, [details.id]: 'Client supplied details about this matter.' };
  }
  return undefined;
}

/** Reusable smoke checks for conditional flow behavior in every registered area. */
export function validatePracticeAreaScenarios(practiceAreaId: PracticeAreaId): PracticeAreaScenarioResult {
  const errors: string[] = [];
  const intakeModule = getIntakeModule(practiceAreaId);
  const initial = getNextQuestions(practiceAreaId, {}, []);
  const normal = initial.length > 0;
  if (!normal) errors.push('Normal path did not present an initial question.');

  const optional = initial.find((question) => !question.required);
  const optionalSkip = optional
    ? !getNextQuestions(practiceAreaId, { [optional.id]: null }, [optional.id]).some((question) => question.id === optional.id)
    : true;
  if (!optionalSkip) errors.push('A skipped optional question returned again.');

  const candidateBranch = intakeModule.branches.find((branch) => branch.when.conditions.length > 0 &&
    branch.actions.some((action) => action.type === 'add-questions' && action.questionIds.length > 0) &&
    branch.when.conditions.some((condition) => condition.operator === 'equals' || condition.operator === 'contains'));
  let conditional = false;
  let irrelevantBranch = false;
  if (candidateBranch) {
    const selectedConditions = candidateBranch.when.match === 'all'
      ? candidateBranch.when.conditions
      : [candidateBranch.when.conditions.find((condition) => condition.operator === 'equals' || condition.operator === 'contains')!];
    const answers: AnswerMap = {};
    for (const condition of selectedConditions) {
      const value = seedForCondition(condition.operator, condition.value);
      if (value !== undefined) answers[condition.questionId] = value;
    }
    const expected = candidateBranch.actions.flatMap((action) => action.type === 'add-questions' ? action.questionIds : []);
    const visible = new Set(getNextQuestions(practiceAreaId, answers, Object.keys(answers)).map((question) => question.id));
    conditional = expected.some((id) => visible.has(id));
    if (!conditional) errors.push(`Conditional branch ${candidateBranch.id} did not expose a follow-up.`);

    const irrelevantAnswers = { ...answers };
    const trigger = selectedConditions[0];
    irrelevantAnswers[trigger.questionId] = trigger.value === true ? false : trigger.value === false ? true : '__unmatched__';
    const unrelated = new Set(getNextQuestions(practiceAreaId, irrelevantAnswers, Object.keys(irrelevantAnswers)).map((question) => question.id));
    irrelevantBranch = expected.every((id) => !unrelated.has(id));
    if (!irrelevantBranch) errors.push(`Conditional branch ${candidateBranch.id} appeared after its trigger was changed.`);
  } else {
    errors.push('No answer-driven question branch was available to exercise.');
  }

  const contradictionFixture = findContradictionFixture(practiceAreaId);
  const contradictions = contradictionFixture ? detectIntakeContradictions(practiceAreaId, contradictionFixture) : [];
  const contradiction = Boolean(contradictionFixture && contradictions.length);
  if (!contradiction) errors.push('No contradicting status/details fixture was detected for this area.');

  const completedAnswers: AnswerMap = {};
  const answeredIds: string[] = [];
  let completion = false;
  for (let step = 0; step < 250; step += 1) {
    const next = getNextQuestions(practiceAreaId, completedAnswers, answeredIds);
    if (!next.length) { completion = true; break; }
    const question = next[0];
    completedAnswers[question.id] = sampleAnswer(question);
    answeredIds.push(question.id);
  }
  if (!completion) errors.push('Default answer traversal did not reach completion within 250 questions.');

  return {
    practiceAreaId,
    checks: { normal, conditional, 'optional-skip': optionalSkip, 'irrelevant-branch': irrelevantBranch, contradiction, completion },
    errors,
    passed: errors.length === 0,
  };
}

export function validateAllPracticeAreaScenarios(practiceAreaIds: PracticeAreaId[]): PracticeAreaScenarioResult[] {
  return practiceAreaIds.map(validatePracticeAreaScenarios);
}
export function validateAllRegisteredPracticeAreaScenarios(): PracticeAreaScenarioResult[] {
  return validateAllPracticeAreaScenarios(practiceAreas.map((area) => area.id));
}
