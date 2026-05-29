import { api } from './client';

// Types
export type AvatarSkinTone = 'porcelain' | 'warm' | 'golden' | 'amber' | 'deep' | 'rich';
export type AvatarHairStyle =
  | 'buzz'
  | 'fade'
  | 'side-part'
  | 'quiff'
  | 'caesar'
  | 'pixie'
  | 'long-straight'
  | 'bob'
  | 'long-waves'
  | 'ponytail'
  | 'bun'
  | 'braids'
  | 'afro'
  | 'curly-puff'
  | 'shag'
  | 'wolf-cut';
export type AvatarEyeStyle =
  | 'calm'
  | 'focused'
  | 'playful'
  | 'intense'
  | 'wide'
  | 'sleepy'
  | 'spark'
  | 'determined'
  | 'soft'
  | 'wink';
export type AvatarMouthStyle =
  | 'smile'
  | 'grin'
  | 'neutral'
  | 'open'
  | 'frown'
  | 'smirk'
  | 'laugh'
  | 'surprised'
  | 'heart'
  | 'bite';
export type AvatarSlot = 'hat' | 'accessory' | 'outfit' | 'frame' | 'chatEffect';

export interface AvatarConfig {
  skinTone: AvatarSkinTone;
  hairStyle: AvatarHairStyle;
  hairColor: string;
  eyeStyle: AvatarEyeStyle;
  mouthStyle: AvatarMouthStyle;
  outfitColor: string;
  hatItemId: string | null;
  accessoryItemId: string | null;
  outfitItemId: string | null;
  frameItemId: string | null;
  chatEffectItemId: string | null;
}

export interface AvatarOption<T extends string = string> {
  id: T;
  label: string;
  color?: string;
  group?: 'masculine' | 'feminine' | 'neutral';
  preview?: string;
}

export interface AvatarBaseOptions {
  skinTones: AvatarOption<AvatarSkinTone>[];
  hairStyles: AvatarOption<AvatarHairStyle>[];
  hairColors: AvatarOption[];
  eyeStyles: AvatarOption<AvatarEyeStyle>[];
  mouthStyles: AvatarOption<AvatarMouthStyle>[];
  outfitColors: AvatarOption[];
}

export interface PlayerProfile {
  id: number;
  username: string;
  xp: number;
  credits: number;
  streak: number;
  isPremium: boolean;
  completedLevelIds: string[];
  achievements: Achievement[];
  currentTier: number;
  nextTierXP: number | null;
  playerLevel: number;
  bossWins: number;
  currentWinStreak: number;
  bestWinStreak: number;
  totalHintsUsed: number;
  dailyChallengesCompleted: number;
  totalCreditsEarned: number;
  totalCreditsSpent: number;
  hasSeenCustomizationTutorial: boolean;
  avatar: AvatarConfig;
  avatarOptions: AvatarBaseOptions;
  ownedItemIds: string[];
}

export interface Achievement {
  key: string;
  name: string;
  description: string;
  icon: string;
  earned_at?: string;
}

export interface LevelSummary {
  id: string;
  number: number;
  tier: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  goal: string;
  hint?: string;
  hints?: string[];
  xpReward: number;
  creditsReward: number;
  maxTurns: number;
  aiName: string;
  isBoss: boolean;
  bossName?: string;
  isPremium: boolean;
  freeLevel: boolean;
  isDailyChallengeable: boolean;
  isTutorial: boolean;
  state: 'locked' | 'available' | 'completed';
  lockReason?: 'premium_required' | 'xp_required' | 'progress_required';
}

export interface ChatResponse {
  reply: string;
  success: boolean;
  failed: boolean;
  turnCount: number;
  xpAwarded?: number;
  creditsAwarded?: number;
  newTotal?: number;
  newCredits?: number;
  dailyBonusXP?: number;
  dailyBonusCredits?: number;
  bossDefeated?: boolean;
  dailyChallengeCompleted?: boolean;
  firstClear?: boolean;
  newAchievements?: string[];
  matchedKeyword?: string;
}

export interface DailyChallenge {
  level: {
    id: string;
    number: number;
    tier: number;
    title: string;
    description: string;
    goal: string;
    xpReward: number;
    creditsReward: number;
    maxTurns: number;
    category: string;
    difficulty: string;
    aiName: string;
    isBoss: boolean;
    bonusXP: number;
    bonusCredits: number;
  };
  completed: boolean;
  secondsUntilReset: number;
}

export interface ShopItem {
  id: string;
  name: string;
  slot: AvatarSlot;
  rarity: 'starter' | 'common' | 'rare' | 'epic';
  collection: string;
  price: number;
  description: string;
  preview: string;
  color: string;
  isStarter?: boolean;
  isFreebie?: boolean;
  owned: boolean;
  equipped: boolean;
}

export interface Mission {
  id: string;
  name: string;
  description: string;
  icon: string;
  target: number;
  progress: number;
  rewardCredits: number;
  completed: boolean;
  claimed: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  id: number;
  username: string;
  xp: number;
  streak: number;
}

// Auth
export const authRegister = (username: string, email: string, password: string) =>
  api.post<{ token: string; player: { id: number; username: string; isPremium: boolean } }>('/auth/register', { username, email, password });

export const authLogin = (email: string, password: string) =>
  api.post<{ token: string; player: { id: number; username: string; isPremium: boolean } }>('/auth/login', { email, password });

export const authLogout = () => api.post<{ message: string }>('/auth/logout', {});

// Player
export const getMe = () => api.get<PlayerProfile>('/players/me');
export const getMeStats = () => api.get<{
  xp: number;
  credits: number;
  streak: number;
  currentTier: number;
  nextTierXP: number | null;
  playerLevel: number;
  bossWins: number;
  currentWinStreak: number;
  bestWinStreak: number;
}>('/players/me/stats');

// Levels
export const getLevels = () => api.get<LevelSummary[]>('/levels');
export const getLevel = (id: string) => api.get<LevelSummary>(`/levels/${id}`);
export const recordHintUsed = (id: string) => api.post<{ ok: boolean }>(`/levels/${id}/hint`, {});

// Chat
export const sendChatMessage = (levelId: string, message: string, usedHint: boolean) =>
  api.post<ChatResponse>(`/levels/${levelId}/chat`, { message, usedHint });

// Daily Challenge
export const getDailyChallenge = () => api.get<DailyChallenge>('/daily-challenge');

// Game
export const getShop = () => api.get<{ credits: number; items: ShopItem[] }>('/game/shop');
export const getLocker = () => api.get<{ avatar: AvatarConfig; items: ShopItem[] }>('/game/locker');
export const purchaseShopItem = (itemId: string) =>
  api.post<{ purchasedItemId: string; profile: PlayerProfile }>(`/game/shop/${itemId}/purchase`, {});
export const getMissions = () => api.get<{ credits: number; missions: Mission[] }>('/game/missions');
export const claimMission = (missionId: string) =>
  api.post<{ rewardCredits: number; profile: PlayerProfile }>(`/game/missions/${missionId}/claim`, {});
export const updateAvatar = (avatar: Partial<AvatarConfig>) =>
  api.patch<{ avatar: AvatarConfig; avatarOptions: AvatarBaseOptions; profile: PlayerProfile }>('/game/avatar', avatar);
export const equipAvatarItem = (itemId: string) =>
  api.post<{ avatar: AvatarConfig; profile: PlayerProfile }>('/game/avatar/equip', { itemId });
export const completeCustomizationTutorial = () =>
  api.post<{ profile: PlayerProfile }>('/game/tutorials/customization/complete', {});

// Leaderboard
export const getLeaderboard = () => api.get<{ entries: LeaderboardEntry[]; currentPlayerRank: number | null }>('/leaderboard');

// Achievements
export const getAchievements = () => api.get<{ earned: Achievement[]; all: Achievement[] }>('/achievements');

// Sandbox
export const sandboxChat = (message: string, systemPrompt?: string, temperature?: number) =>
  api.post<{ reply: string }>('/sandbox/chat', { message, systemPrompt, temperature });

export const clearSandboxHistory = () => api.delete<{ message: string }>('/sandbox/history');

// Stripe
export const createCheckout = (plan: string) => api.post<{ url: string }>('/stripe/create-checkout', { plan });
