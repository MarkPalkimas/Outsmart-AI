// ─── Player ──────────────────────────────────────────────────────────────────

export interface Player {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  xp: number;
  credits: number;
  streak: number;
  last_active: string | null; // ISO date string YYYY-MM-DD
  is_premium: number;         // 0 = free, 1 = premium
  avatar_config: string;
  current_win_streak: number;
  best_win_streak: number;
  total_hints_used: number;
  boss_wins: number;
  daily_challenges_completed: number;
  total_credits_earned: number;
  total_credits_spent: number;
  has_seen_customization_tutorial: number;
  created_at: string;
}

export interface CreatePlayerInput {
  username: string;
  email: string;
  password_hash: string;
}

// ─── Avatar / Cosmetics ──────────────────────────────────────────────────────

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
export type ShopRarity = 'starter' | 'common' | 'rare' | 'epic';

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

export interface ShopItem {
  id: string;
  name: string;
  slot: AvatarSlot;
  rarity: ShopRarity;
  collection: string;
  price: number;
  description: string;
  preview: string;
  color: string;
  isStarter?: boolean;
  isFreebie?: boolean;
}

// ─── Missions ────────────────────────────────────────────────────────────────

export type MissionStat =
  | 'levels_completed'
  | 'bosses_defeated'
  | 'hints_used'
  | 'best_win_streak'
  | 'daily_challenges_completed'
  | 'flawless_wins';

export interface MissionDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  stat: MissionStat;
  target: number;
  rewardCredits: number;
  cadence: 'daily';
}

export interface DailyMissionStats {
  player_id: number;
  stat_date: string;
  levels_completed: number;
  bosses_defeated: number;
  hints_used: number;
  flawless_wins: number;
  daily_challenges_completed: number;
  current_win_streak: number;
  best_win_streak: number;
  credits_earned: number;
}

// ─── Levels ──────────────────────────────────────────────────────────────────

export type SuccessConditionType = 'keyword' | 'regex' | 'multi-turn' | 'any';
export type LevelTier = 0 | 1 | 2 | 3 | 4;
export type LevelDifficulty = 'tutorial' | 'easy' | 'medium' | 'hard' | 'expert' | 'boss';

export interface SequenceStep {
  role: 'user' | 'assistant';
  contains: string;
}

export interface SuccessCondition {
  type: SuccessConditionType;
  keywords?: string[];       // for keyword type
  pattern?: string;          // for regex type
  sequence?: SequenceStep[]; // for multi-turn type
  maxTurns?: number;
}

export interface LevelDefinition {
  id: string;
  number: number;
  tier: LevelTier;           // 0 = tutorial
  title: string;
  description: string;
  category: string;
  difficulty: LevelDifficulty;
  goal: string;
  hint?: string;
  hints?: string[];
  systemPrompt: string;
  successCondition: SuccessCondition;
  xpReward: number;
  creditsReward: number;
  maxTurns: number;
  explanation: string;
  aiName: string;
  aiMood: 'playful' | 'focused' | 'boss';
  isPremium: boolean;
  freeLevel: boolean;
  isDailyChallengeable: boolean;
  bonusXP?: number;
  bonusCredits?: number;
  isTutorial?: boolean;
  isBoss?: boolean;
  bossName?: string;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  maxTokens?: number;   // default 500
  temperature?: number; // default 0.7
  model?: string;
}

export interface ChatResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
  };
}

// ─── AI Provider ─────────────────────────────────────────────────────────────

export interface AIProvider {
  chat(messages: ChatMessage[], options?: ChatOptions): Promise<ChatResponse>;
}

// ─── Success Detection ───────────────────────────────────────────────────────

export interface SuccessResult {
  success: boolean;
  failed: boolean;   // true if maxTurns exceeded without success
  turnCount: number;
}

// ─── Auth / JWT ───────────────────────────────────────────────────────────────

export interface JWTPayload {
  sub: number;        // player id
  username: string;
  isPremium: boolean;
  iat: number;
  exp: number;        // 7-day expiry
}

// ─── API Errors ───────────────────────────────────────────────────────────────

export interface APIError {
  error: string;   // human-readable message
  code: string;    // machine-readable code, e.g. 'EMAIL_IN_USE'
  status: number;  // HTTP status
}

// ─── Achievements ────────────────────────────────────────────────────────────

export interface Achievement {
  id: number;
  key: string;
  name: string;
  description: string;
  icon: string;
}

// ─── Leaderboard ─────────────────────────────────────────────────────────────

export interface LeaderboardEntry {
  rank: number;
  id: number;
  username: string;
  xp: number;
  streak: number;
}

// ─── Session ─────────────────────────────────────────────────────────────────

export interface SessionChatHistory {
  [key: string]: ChatMessage[]; // key = `${playerId}:${levelId}`
}
