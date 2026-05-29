import { TIER_XP_THRESHOLDS, levels } from './levels';
import type { LevelDefinition } from './types';

export type LevelState = 'locked' | 'available' | 'completed';
export type LevelLockReason = 'premium_required' | 'xp_required' | 'progress_required';

const TIER_ORDER = [0, 1, 2, 3, 4] as const;

export function getCurrentTier(xp: number): number {
  let tier = 0;
  for (const candidate of TIER_ORDER) {
    if (xp >= (TIER_XP_THRESHOLDS[candidate] ?? 0)) {
      tier = candidate;
    }
  }
  return tier;
}

export function getNextTierXP(xp: number): number | null {
  for (const candidate of TIER_ORDER) {
    const threshold = TIER_XP_THRESHOLDS[candidate] ?? 0;
    if (xp < threshold) {
      return threshold;
    }
  }
  return null;
}

export function getPlayerLevel(xp: number): number {
  return Math.max(1, Math.floor(xp / 180) + 1);
}

export function getVisibleWindow(completedCount: number): number {
  return Math.min(levels.length, Math.max(3, completedCount + 3));
}

export function getLevelState(
  level: LevelDefinition,
  player: { isPremium: boolean; xp: number; completedIds: string[] }
): { state: LevelState; lockReason?: LevelLockReason } {
  const completedCount = player.completedIds.length;

  if (player.completedIds.includes(level.id)) {
    return { state: 'completed' };
  }

  if (level.isPremium && !player.isPremium) {
    return { state: 'locked', lockReason: 'premium_required' };
  }

  const tierThreshold = TIER_XP_THRESHOLDS[level.tier] ?? 0;
  if (player.xp < tierThreshold) {
    return { state: 'locked', lockReason: 'xp_required' };
  }

  if (level.number > getVisibleWindow(completedCount)) {
    return { state: 'locked', lockReason: 'progress_required' };
  }

  return { state: 'available' };
}
