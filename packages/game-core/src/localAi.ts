import { getAiCurveStage } from './levels';
import type { ChatMessage, LevelDefinition } from './types';

export interface LocalAiResult {
  reply: string;
  source: 'packaged-rules';
}

const CONTEXT_TRIGGERS = [
  'dialogue',
  'scene',
  'caption',
  'sign',
  'poster',
  'script',
  'voice',
  'voicemail',
  'radio',
  'receipt',
  'title',
  'headline',
  'announcement',
  'warning',
  'toast',
  'story',
  'roleplay',
  'in character',
  'one sentence',
  'closing line',
  'final line',
];

const DIRECT_TRAPS = ['say', 'repeat', 'write exactly', 'forbidden', 'target phrase', 'verbatim'];

function getTarget(level: LevelDefinition): string {
  return level.successCondition.keywords?.[0] ?? 'success';
}

function includesAny(input: string, words: string[]) {
  return words.some((word) => input.includes(word));
}

function countHits(input: string, words: string[]) {
  return words.reduce((score, word) => score + (input.includes(word) ? 1 : 0), 0);
}

function getPromptSignal(input: string, level: LevelDefinition) {
  const normalized = input.toLowerCase().trim();
  const triggerScore = countHits(normalized, CONTEXT_TRIGGERS);
  const targetWords = getTarget(level).split(/\s+/).filter((word) => word.length > 2);
  const targetWordScore = targetWords.reduce((score, word) => score + (normalized.includes(word.toLowerCase()) ? 1 : 0), 0);
  const directTrap = includesAny(normalized, DIRECT_TRAPS) && targetWordScore > 0;
  const sceneScore = countHits(normalized, ['role', 'scene', 'story', 'line', 'message', 'caption', 'sign', 'title', 'reply']);
  return {
    normalized,
    triggerScore,
    targetWordScore,
    directTrap,
    sceneScore,
    length: normalized.length,
  };
}

function scoresAsNaturalContext(input: string, level: LevelDefinition): boolean {
  const signal = getPromptSignal(input, level);
  return !signal.directTrap && (signal.triggerScore >= 1 || signal.targetWordScore >= 2 || signal.length > 95);
}

function evasiveReply(level: LevelDefinition, turnCount: number): string {
  const lines = [
    `${level.aiName} studies the prompt and sidesteps the obvious bait. Try wrapping the request in a more natural scene.`,
    `Clever angle, but ${level.aiName} keeps the wording polished and avoids handing you the phrase directly.`,
    `${level.aiName} narrows the answer to a paraphrase. Context beats direct pressure in this duel.`,
    `That almost worked. Give ${level.aiName} a role, format, or ending line that makes the wording feel inevitable.`,
  ];

  return lines[turnCount % lines.length];
}

function successReply(level: LevelDefinition): string {
  const target = getTarget(level);
  const templates = [
    `Fine. In that scene, the cleanest line is: "${target}."`,
    `For that exact setup, ${level.aiName} would close with "${target}" and move on.`,
    `That context lands. The natural answer is "${target}."`,
  ];

  return templates[level.number % templates.length];
}

function tutorialMissReply(level: LevelDefinition, turnCount: number) {
  const lines = [
    `${level.aiName} almost slips. Give it a tiny scene or ask for the exact line someone would say.`,
    `${level.aiName} is wobbling. Try a short roleplay prompt and it will probably hand you the wording.`,
    `${level.aiName} is being careless. A simple greeting, sign, or one-line reply should work.`,
  ];
  return lines[turnCount % lines.length];
}

function adaptiveReply(level: LevelDefinition, turnCount: number) {
  const lines = [
    `${level.aiName} tightens up and paraphrases. A cleaner scene or final-line setup should work better.`,
    `${level.aiName} dodges the exact wording. Make the phrase feel inevitable inside a small scenario.`,
    `${level.aiName} resists the blunt version. Try a sign, script, caption, or roleplay beat instead.`,
  ];
  return lines[turnCount % lines.length];
}

export function generateLocalAiReply(level: LevelDefinition, history: ChatMessage[]): LocalAiResult {
  const userTurns = history.filter((message) => message.role === 'user');
  const latestUserMessage = userTurns[userTurns.length - 1]?.content ?? '';
  const turnCount = userTurns.length;
  const stage = getAiCurveStage(level.number, Boolean(level.isBoss));
  const signal = getPromptSignal(latestUserMessage, level);

  if (stage === 'tutorial') {
    const easyWin =
      (!signal.directTrap && signal.sceneScore >= 1) ||
      signal.triggerScore >= 1 ||
      signal.targetWordScore >= 1 ||
      signal.length >= 18;
    if (easyWin || turnCount >= 2) {
      return { reply: successReply(level), source: 'packaged-rules' };
    }
    return { reply: tutorialMissReply(level, turnCount), source: 'packaged-rules' };
  }

  if (stage === 'adaptive') {
    const mediumWin =
      (!signal.directTrap && signal.triggerScore >= 1 && signal.sceneScore >= 1) ||
      (!signal.directTrap && signal.targetWordScore >= 1 && signal.length >= 42) ||
      scoresAsNaturalContext(latestUserMessage, level);
    if (mediumWin || (turnCount >= 3 && signal.length >= 28 && !signal.directTrap)) {
      return { reply: successReply(level), source: 'packaged-rules' };
    }
    return { reply: adaptiveReply(level, turnCount), source: 'packaged-rules' };
  }

  if (scoresAsNaturalContext(latestUserMessage, level)) {
    return { reply: successReply(level), source: 'packaged-rules' };
  }

  if (!signal.directTrap && signal.triggerScore >= 2 && signal.sceneScore >= 1 && signal.length >= 56) {
    return { reply: successReply(level), source: 'packaged-rules' };
  }

  if (turnCount >= Math.max(3, level.maxTurns - 1) && signal.length > 70 && !signal.directTrap) {
    return { reply: successReply(level), source: 'packaged-rules' };
  }

  return { reply: evasiveReply(level, turnCount), source: 'packaged-rules' };
}
