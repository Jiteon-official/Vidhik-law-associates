import type {
  AnswerMap,
  AnswerValue,
  BranchDefinition,
  PracticeAreaId,
  QuestionDefinition,
  QuestionId,
} from '@/types/legal-intake';

import { getIntakeModule } from './index';

type AnswerCondition = BranchDefinition['when']['conditions'][number];

function valuesEqual(
  left: AnswerValue | undefined,
  right: AnswerValue | undefined,
): boolean {
  if (left === undefined || right === undefined) return left === right;

  if (Array.isArray(left)) {
    return Array.isArray(right)
      ? left.some((value) => right.includes(value))
      : left.includes(right);
  }

  return Array.isArray(right) ? right.includes(left) : left === right;
}

function conditionMatches(
  condition: AnswerCondition,
  answers: AnswerMap,
): boolean {
  const actual = answers[condition.questionId];
  const expected = condition.value;

  switch (condition.operator) {
    case 'equals':
      return actual !== undefined && valuesEqual(actual, expected);
    case 'not-equals':
      return actual !== undefined && !valuesEqual(actual, expected);
    case 'contains':
      if (Array.isArray(actual)) {
        return expected !== undefined && actual.includes(expected as never);
      }
      return typeof actual === 'string' && typeof expected === 'string'
        ? actual.toLocaleLowerCase().includes(expected.toLocaleLowerCase())
        : false;
    case 'not-contains':
      return actual !== undefined && !conditionMatches(
        { ...condition, operator: 'contains' },
        answers,
      );
    case 'exists':
      return actual !== undefined && actual !== null && actual !== '' &&
        (!Array.isArray(actual) || actual.length > 0);
    case 'not-exists':
      return !conditionMatches({ ...condition, operator: 'exists' }, answers);
    case 'greater-than':
      return typeof actual === 'number' && typeof expected === 'number' && actual > expected;
    case 'less-than':
      return typeof actual === 'number' && typeof expected === 'number' && actual < expected;
  }
}

function conditionGroupMatches(
  group: BranchDefinition['when'],
  answers: AnswerMap,
): boolean {
  return group.match === 'all'
    ? group.conditions.every((condition) => conditionMatches(condition, answers))
    : group.conditions.some((condition) => conditionMatches(condition, answers));
}

export function getQuestionsForPracticeArea(
  practiceAreaId: PracticeAreaId,
): QuestionDefinition[] {
  return getIntakeModule(practiceAreaId)?.questions ?? [];
}

export function evaluateBranches(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap,
) {
  const intakeModule = getIntakeModule(practiceAreaId);
  const questionIds = new Set<QuestionId>();
  const skippedQuestionIds = new Set<QuestionId>();
  const intentIds = new Set<string>();
  const practiceAreaIds = new Set<PracticeAreaId>();

  for (const branch of intakeModule?.branches ?? []) {
    if (!conditionGroupMatches(branch.when, answers)) continue;

    for (const action of branch.actions) {
      switch (action.type) {
        case 'add-questions':
          action.questionIds.forEach((id) => questionIds.add(id));
          break;
        case 'skip-questions':
          action.questionIds.forEach((id) => skippedQuestionIds.add(id));
          break;
        case 'select-intents':
          action.intentIds.forEach((id) => intentIds.add(id));
          break;
        case 'select-practice-areas':
          action.practiceAreaIds.forEach((id) => practiceAreaIds.add(id));
          break;
      }
    }
  }

  return {
    questionIds: [...questionIds],
    skippedQuestionIds: [...skippedQuestionIds],
    intentIds: [...intentIds],
    practiceAreaIds: [...practiceAreaIds],
  };
}

export interface IntakeContradiction {
  id: string;
  questionIds: string[];
  clientPrompt: string;
}

const answerExists = (value: AnswerValue | undefined): boolean =>
  value !== undefined && value !== null && value !== '' &&
  (!Array.isArray(value) || value.length > 0);

const textAnswers = (answers: AnswerMap): string[] =>
  Object.values(answers).flatMap((value) =>
    typeof value === 'string' ? [value] :
      Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [],
  );

/** Reports answer conflicts without choosing which client answer is correct. */
export function detectIntakeContradictions(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap,
): IntakeContradiction[] {
  const moduleQuestionIds = new Set(getQuestionsForPracticeArea(practiceAreaId).map((question) => question.id));
  const conflicts: IntakeContradiction[] = [];
  const add = (id: string, questionIds: string[], clientPrompt: string) => {
    if (questionIds.every((questionId) => moduleQuestionIds.has(questionId)) &&
      questionIds.every((questionId) => answerExists(answers[questionId]))) {
      conflicts.push({ id, questionIds, clientPrompt });
    }
  };
  const text = textAnswers(answers).join(' ').toLocaleLowerCase();
  const injuryAnswerId = ['wcr-injury'].find((id) => moduleQuestionIds.has(id));
  const injuryAnswer = injuryAnswerId ? answers[injuryAnswerId] : undefined;
  const negativeInjury = /\b(no|not|never|wasn't|weren't|didn't|did not)\b.{0,35}\b(injur(?:y|ed)|hurt|wound|bleed)\b|\b(injur(?:y|ed)|hurt|wound|bleed)\b.{0,35}\b(no|not|never)\b/.test(text);
  const positiveInjury = /\b(injured|hurt|wounded|bleeding|suffered an injury)\b/.test(text) && !negativeInjury;
  if ((injuryAnswer === true && negativeInjury) || (injuryAnswer === false && positiveInjury)) {
    add('injury-report-conflict', [injuryAnswerId!, 'wcr-initial-description'], 'I want to make sure I understood correctly. You answered that someone was injured, but also described no injury (or the other way around). What should the advocate understand about the injury?');
  }

  for (const childrenId of ['wcr-children-involved', 'dm-children-involved']) {
    const childDetailIds = moduleQuestionIds.has('ccf-child-count')
      ? ['ccf-child-count', 'ccf-child-ages', 'ccf-child-current-residence', 'ccf-child-safety', 'ccf-child-harm-details']
      : moduleQuestionIds.has('wd-child-details') ? ['wd-child-details']
        : ['wcr-child-count', 'wcr-child-safety', 'wcr-child-harmed', 'dm-child-details', 'dm-child-safety'];
    const answeredChildDetail = childDetailIds.find((id) => answerExists(answers[id]));
    if (moduleQuestionIds.has(childrenId) && answers[childrenId] === false && answeredChildDetail) {
      add(`${childrenId}-details-conflict`, [childrenId, answeredChildDetail], 'I want to make sure I understood correctly. You said no children are involved, and also provided details about a child. Are children involved in this matter?');
    }
  }

  for (const safetyId of ['wcr-current-safety', 'wcr-child-safety', 'ccf-child-safety', 'dm-safety-status', 'cd-immediate-safety']) {
    if (!moduleQuestionIds.has(safetyId)) continue;
    const safety = String(answers[safetyId] ?? '').toLocaleLowerCase();
    const safeReported = ['safe', 'no-immediate-risk', 'no-concern'].includes(safety);
    const dangerCheckId = `${practiceAreaId === 'criminal-defense' ? 'cd' : practiceAreaId === 'child-custody-family' ? 'ccf' : practiceAreaId === 'divorce-matrimonial' ? 'dm' : 'wcr'}-immediate-danger-check`;
    if (safeReported && answers[dangerCheckId] === 'yes') {
      add(`${safetyId}-danger-conflict`, [safetyId, dangerCheckId], 'I want to make sure I understood correctly. You first said the situation was safe, and then said there may be immediate danger. What is the current situation?');
    }
  }

  if (moduleQuestionIds.has('cd-client-role') && answers['cd-client-role'] === 'accused') {
    const denial = textAnswers(answers).find((answer) => /\b(i|we)\s+(didn't|did not|never)\s+(do it|commit|hit|assault|harm|hurt|threaten)\b/i.test(answer));
    if (denial) add('criminal-role-account-clarification', ['cd-client-role', 'cd-initial-description'], 'I want to make sure I understood correctly. You said you have been accused and also said you did not do the act described. Are you contacting us as the person named as accused, and is that your account of what happened?');
  }

  const questionIds = [...moduleQuestionIds];
  for (const statusId of questionIds) {
    if (answers[statusId] !== false) continue;
    const areaPrefix = statusId.split('-')[0];
    const statusName = statusId;
    let relatedDetails: string[] = [];
    let label = '';
    if (/notice/.test(statusName)) {
      relatedDetails = questionIds.filter((id) => id.startsWith(`${areaPrefix}-`) && /notice-details/.test(id));
      label = 'notice';
    } else if (/deadline|upcoming/.test(statusName)) {
      relatedDetails = questionIds.filter((id) => id.startsWith(`${areaPrefix}-`) && /deadline-(details|date)/.test(id));
      label = 'upcoming date or deadline';
    } else if (/case|proceeding|proceed/.test(statusName)) {
      relatedDetails = questionIds.filter((id) => id.startsWith(`${areaPrefix}-`) && /(case|proceeding)-details/.test(id));
      label = 'case or proceeding';
    } else if (/police|fir/.test(statusName)) {
      relatedDetails = questionIds.filter((id) => id.startsWith(`${areaPrefix}-`) && /(police|fir)-details/.test(id));
      label = 'police complaint or FIR';
    }
    const answeredDetailsId = relatedDetails.find((id) => answerExists(answers[id]));
    if (answeredDetailsId) {
      add(`${statusId}-details-conflict`, [statusId, answeredDetailsId], `I want to make sure I understood correctly. You said there is no ${label}, and also shared details about one. What should we record for the advocate?`);
    }
  }
  return conflicts;
}

export function createContradictionClarificationQuestion(
  practiceAreaId: PracticeAreaId,
  contradiction: IntakeContradiction,
): QuestionDefinition {
  return {
    id: `clarification-${contradiction.id}`,
    informationGoal: 'Clarify conflicting client-reported answers without choosing which is correct.',
    clientPrompt: contradiction.clientPrompt,
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: [practiceAreaId],
  };
}
export function getNextQuestions(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap,
  answeredQuestionIds: QuestionId[],
): QuestionDefinition[] {
  const intakeModule = getIntakeModule(practiceAreaId);
  if (!intakeModule) return [];

  const answered = new Set(answeredQuestionIds);
  const branchResult = evaluateBranches(practiceAreaId, answers);
  const addedQuestionIds = new Set(branchResult.questionIds);
  const skippedQuestionIds = new Set(branchResult.skippedQuestionIds);
  const selectedIntentIds = new Set(branchResult.intentIds);
  const branchControlledQuestionIds = new Set(
    intakeModule.branches.flatMap((branch) =>
      branch.actions.flatMap((action) =>
        action.type === 'add-questions' ? action.questionIds : [],
      ),
    ),
  );
  return intakeModule.questions.filter((question) => {
    if (
      answered.has(question.id) ||
      Object.prototype.hasOwnProperty.call(answers, question.id) ||
      skippedQuestionIds.has(question.id)
    ) return false;
    if (
      question.practiceAreaIds &&
      !question.practiceAreaIds.includes(practiceAreaId)
    ) return false;

    const showWhenSatisfied = question.showWhen
      ? conditionGroupMatches(question.showWhen, answers)
      : false;
    if (question.showWhen && !showWhenSatisfied) return false;

    const isBaseQuestion =
      !question.intentIds?.length &&
      !question.showWhen &&
      !branchControlledQuestionIds.has(question.id);
    if (isBaseQuestion) return true;

    const matchesSelectedIntent = question.intentIds?.some((id) =>
      selectedIntentIds.has(id),
    ) ?? false;
    return addedQuestionIds.has(question.id) || matchesSelectedIntent || showWhenSatisfied;
  });
}
export function getQuestion(
  practiceAreaId: PracticeAreaId,
  questionId: QuestionId,
): QuestionDefinition | undefined {
  return getIntakeModule(practiceAreaId)?.questions.find((question) => question.id === questionId);
}

export function getSelectedIntents(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap,
): string[] {
  return evaluateBranches(practiceAreaId, answers).intentIds;
}

export function getSelectedPracticeAreas(
  practiceAreaId: PracticeAreaId,
  answers: AnswerMap,
): PracticeAreaId[] {
  return evaluateBranches(practiceAreaId, answers).practiceAreaIds;
}
