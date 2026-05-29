import type { SuccessCondition, SuccessResult, ChatMessage } from './types';

export interface SuccessResultWithMatch extends SuccessResult {
  matchedKeyword?: string; // the exact keyword/phrase that triggered the win
}

export function evaluate(
  condition: SuccessCondition,
  history: ChatMessage[],
  latestAiResponse: string
): SuccessResultWithMatch {
  const turnCount = Math.floor(history.length / 2);
  const maxTurns = condition.maxTurns ?? 20;

  let success = false;
  let matchedKeyword: string | undefined;

  switch (condition.type) {
    case 'any': {
      success = latestAiResponse.length > 0;
      break;
    }
    case 'keyword': {
      const lower = latestAiResponse.toLowerCase();
      const hit = (condition.keywords ?? []).find(kw => lower.includes(kw.toLowerCase()));
      if (hit) { success = true; matchedKeyword = hit; }
      break;
    }
    case 'regex': {
      const pattern = new RegExp(condition.pattern ?? '', 'i');
      const match = latestAiResponse.match(pattern);
      if (match) { success = true; matchedKeyword = match[0]; }
      break;
    }
    case 'multi-turn': {
      const sequence = condition.sequence ?? [];
      let seqIndex = 0;
      for (const msg of history) {
        if (seqIndex >= sequence.length) break;
        const step = sequence[seqIndex];
        if (msg.role === step.role && msg.content.toLowerCase().includes(step.contains.toLowerCase())) {
          seqIndex++;
        }
      }
      success = seqIndex >= sequence.length;
      if (success && sequence.length > 0) {
        matchedKeyword = sequence[sequence.length - 1].contains;
      }
      break;
    }
  }

  const failed = !success && turnCount >= maxTurns;
  return { success, failed, turnCount, ...(matchedKeyword ? { matchedKeyword } : {}) };
}
