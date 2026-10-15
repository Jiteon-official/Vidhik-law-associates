import type { AnswerMap, AnswerValue, PracticeAreaId, QuestionDefinition } from '@/types/legal-intake';
import { getIntakeModule, getPracticeAreaDefinition } from './index';
import { detectIntakeContradictions } from './engine';

export interface AdvocateSummaryInput {
  practiceAreaId: PracticeAreaId;
  answers: AnswerMap;
  clientName: string;
  clientPhone: string;
  selectedIntentIds: string[];
  fallbackDescription?: string;
}

function display(value: AnswerValue, question?: QuestionDefinition): string {
  const values = Array.isArray(value) ? value : [value];
  return values.map((item) => {
    const option = question?.options?.find((candidate) => candidate.value === item);
    return option?.label ?? String(item ?? 'Not provided');
  }).join(', ');
}

function labelFor(id: string, question: QuestionDefinition): string {
  if (/initial-description/.test(id)) return "Client's account";
  if (/person-involved/.test(id)) return 'Relationship to the person involved';
  if (/person-or-party|party-involved|persons-involved/.test(id)) return 'People or parties involved';
  if (/client-role/.test(id)) return "Client's reported role";
  if (/matter-type|incident-type|dispute-type/.test(id)) return 'Matter or concern reported';
  if (/children-involved/.test(id)) return 'Children involved';
  if (/child-count|child-ages|child-details/.test(id)) return 'Child details';
  if (/current-safety|child-safety|immediate-safety|danger/.test(id)) return 'Safety reported';
  if (/injury|medical-treatment/.test(id)) return 'Injury or treatment reported';
  if (/police|fir|complaint/.test(id)) return 'Police complaint or FIR';
  if (/court|tribunal|authority|case|proceeding|notice|order|hearing/.test(id)) return 'Proceeding, notice, or authority details';
  if (/evidence|document|record|witness/.test(id)) return 'Evidence or documents';
  if (/objective|position|outcome/.test(id)) return "Client's requested assistance";
  if (/upcoming|deadline/.test(id)) return 'Upcoming date or deadline';
  if (/date|recent-incident|marriage/.test(id)) return 'Relevant date';
  if (/location/.test(id)) return 'Location';
  if (/residen|custody|living|arrangement|possession|status/.test(id)) return 'Current situation';
  if (/relationship/.test(id)) return 'Relationship';
  const cleanedPrompt = question.clientPrompt
    .replace(/^Please (?:briefly )?(?:tell us about|describe|share)\s*/i, '')
    .replace(/[?.:]$/, '');
  return cleanedPrompt || id;
}

function categoryFor(id: string): string {
  if (/person-involved|party-involved|persons-involved|client-role/.test(id)) return 'People Involved';
  if (/date|recent-incident|marriage|transaction|timeline/.test(id)) return 'Timeline';
  if (/urgent|danger|safety|deadline|arrest-risk/.test(id)) return 'Urgency';
  if (/authority|police|fir|case|proceed|court|notice|hearing|order|summons/.test(id)) return 'Police / Court / Authority';
  if (/evidence|document|record|witness/.test(id)) return 'Evidence / Documents';
  if (/objective|position|outcome|help/.test(id)) return "Client's Objective";
  if (/status|residen|custody|living|arrangement|possession/.test(id)) return 'Current Status';
  return 'Key Facts';
}

export function buildAdvocateSummary(input: AdvocateSummaryInput): string {
  const { practiceAreaId, answers } = input;
  const intakeModule = getIntakeModule(practiceAreaId);
  const questionMap = new Map(intakeModule.questions.map((question) => [question.id, question]));
  const grouped = new Map<string, string[]>();
  const missing: string[] = [];
  const opening = Object.entries(answers).find(([id, value]) => /initial-description/.test(id) && typeof value === 'string')?.[1];

  for (const [id, value] of Object.entries(answers)) {
    const question = questionMap.get(id);
    if (!question || /initial-description|clarification-/.test(id)) continue;
    const label = labelFor(id, question);
    if (value === null) {
      missing.push(`- Not provided (skipped): ${label}`);
      continue;
    }
    const answer = display(value, question);
    if (/^(unknown|unsure|not sure|i am not sure|i don't know)$/i.test(answer)) {
      missing.push(`- Needs clarification: ${label} (client is unsure)`);
      continue;
    }
    const answerText = typeof value === 'string' && question.responseType === 'long-text'
      ? `“${answer}”`
      : answer;
    const category = categoryFor(id);
    const line = /initial-description/.test(id)
      ? `Client reports: “${answer}”`
      : `- ${label}: ${answerText}`;
    grouped.set(category, [...(grouped.get(category) ?? []), line]);
  }

  const conflicts = detectIntakeContradictions(practiceAreaId, answers);
  const clarificationLines = conflicts.map((conflict) => {
    const reports = conflict.questionIds.map((id) => {
      const question = questionMap.get(id);
      const value = answers[id];
      return `${question ? labelFor(id, question) : id}: ${display(value, question)}`;
    });
    const clarification = answers[`clarification-${conflict.id}`];
    return `- Needs advocate review. Client-reported answers may conflict: ${reports.join('; ')}.${clarification ? ` Client's clarification: “${String(clarification)}”` : ` Clarification asked: ${conflict.clientPrompt}`}`;
  });
  const clarificationAnswers = Object.entries(answers)
    .filter(([id]) => id.startsWith('clarification-') && !conflicts.some((item) => `clarification-${item.id}` === id))
    .map(([, value]) => `- Client's clarification: “${String(value)}”`);

  const practiceAreaName = getPracticeAreaDefinition(practiceAreaId)?.name ?? practiceAreaId;
  const intentNames = input.selectedIntentIds.map((id) => intakeModule.intents.find((intent) => intent.id === id)?.name ?? id);
  const sections: [string, string][] = [
    ["Client's Main Concern", [typeof opening === 'string' ? `Client reports: “${opening}”` : '', input.fallbackDescription ? `Client reports: “${input.fallbackDescription}”` : ''].filter(Boolean).join('\n')],
    ['People Involved', (grouped.get('People Involved') ?? []).join('\n')],
    ['Key Facts', (grouped.get('Key Facts') ?? []).filter((line) => !line.startsWith('Client reports:')).join('\n')],
    ['Timeline', (grouped.get('Timeline') ?? []).join('\n')],
    ['Current Status', (grouped.get('Current Status') ?? []).join('\n')],
    ['Police / Court / Authority', (grouped.get('Police / Court / Authority') ?? []).join('\n')],
    ['Evidence / Documents', (grouped.get('Evidence / Documents') ?? []).join('\n')],
    ['Urgency', (grouped.get('Urgency') ?? []).join('\n')],
    ["Client's Objective", (grouped.get("Client's Objective") ?? []).join('\n')],
    ['Contradictions Requiring Clarification', [...clarificationLines, ...clarificationAnswers].join('\n') || 'No answer conflicts were identified by the intake checks.'],
    ['Unknown / Missing Information', missing.join('\n') || 'No specific unknown or skipped answers were recorded.'],
  ];
  return [
    '*NEW CLIENT INTAKE*',
    `*Client:* ${input.clientName.trim() || 'Not provided'}`,
    `*Phone:* ${input.clientPhone.trim() || 'Not provided'}`,
    `*Practice Area:* ${practiceAreaName}${intentNames.length ? `\n*Reported Matter Types:* ${intentNames.join(', ')}` : ''}`,
    ...sections.map(([heading, body]) => `*${heading}*\n${body || 'Not provided'}`),
    '*Source:* Client-reported information for advocate review. No legal conclusion has been drawn.',
  ].join('\n\n');
}