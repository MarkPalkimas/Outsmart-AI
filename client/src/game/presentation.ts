import type { AvatarConfig, AvatarHairStyle, AvatarMouthStyle, AvatarEyeStyle, ShopItem } from '../api/endpoints';

export const RARITY_META = {
  starter: {
    label: 'Starter',
    eyebrow: 'Day-one staple',
    glow: 'rgba(148, 163, 184, 0.34)',
    chip: 'rgba(148, 163, 184, 0.16)',
    text: '#D8E0F2',
  },
  common: {
    label: 'Common',
    eyebrow: 'Clean pickup',
    glow: 'rgba(34, 211, 238, 0.28)',
    chip: 'rgba(34, 211, 238, 0.14)',
    text: '#BAF6FD',
  },
  rare: {
    label: 'Rare',
    eyebrow: 'Flex drop',
    glow: 'rgba(96, 165, 250, 0.34)',
    chip: 'rgba(96, 165, 250, 0.16)',
    text: '#DCEEFF',
  },
  epic: {
    label: 'Epic',
    eyebrow: 'Showpiece',
    glow: 'rgba(168, 85, 247, 0.38)',
    chip: 'rgba(168, 85, 247, 0.18)',
    text: '#F3E8FF',
  },
} as const;

export const COLLECTION_STORIES: Record<string, { tag: string; pitch: string; accent: string }> = {
  Starter: {
    tag: 'Starter Lane',
    pitch: 'Fast, readable cosmetics that teach the loop without cluttering the decision.',
    accent: '#93C5FD',
  },
  Nebula: {
    tag: 'Cosmic Spotlight',
    pitch: 'Deep violet trims and high-contrast glows built for stream-ready portraits.',
    accent: '#8B5CF6',
  },
  Glacier: {
    tag: 'Precision Cool',
    pitch: 'Slick ice-blue panels with a clean competitive silhouette.',
    accent: '#93C5FD',
  },
  Rose: {
    tag: 'Charm Build',
    pitch: 'Warm highlight colors that make softer avatars feel collectible instead of flat.',
    accent: '#F9A8D4',
  },
  Ember: {
    tag: 'Boss Energy',
    pitch: 'Hot contrast and sharper trims for duel intros that read immediately.',
    accent: '#FB7185',
  },
  Mint: {
    tag: 'Fresh Pickup',
    pitch: 'Friendly high-clarity tones that keep silhouettes lively on dark surfaces.',
    accent: '#6EE7B7',
  },
  Amber: {
    tag: 'Golden Signal',
    pitch: 'Warm stage-light accents designed to feel like a reward reveal.',
    accent: '#FCD34D',
  },
  Teal: {
    tag: 'Tech Flow',
    pitch: 'Bright motion-ready trims that pair well with effects and portrait frames.',
    accent: '#5EEAD4',
  },
  Midnight: {
    tag: 'Shadow Kit',
    pitch: 'Low-key luxury with stronger edge detail and stealthier contrast.',
    accent: '#64748B',
  },
  Iris: {
    tag: 'Arena Glow',
    pitch: 'A richer violet family tuned for higher-end cosmetics and reward reveals.',
    accent: '#C4B5FD',
  },
  Lilac: {
    tag: 'Soft Prestige',
    pitch: 'Airy premium tones that still stay legible on the dark base.',
    accent: '#DDD6FE',
  },
  Graphite: {
    tag: 'Tactical Neutral',
    pitch: 'Neutral dark trims that ground louder pieces and keep the avatar readable.',
    accent: '#CBD5E1',
  },
  Aurora: {
    tag: 'Finale Colorway',
    pitch: 'A theatrical blue-violet finish for cosmetics that need to feel high stakes.',
    accent: '#A855F7',
  },
};

export const TIER_THEME = {
  0: {
    label: 'Boot Sequence',
    kicker: 'Learn the slipups',
    description: 'Short welcoming duels that teach the loop and build early confidence fast.',
  },
  1: {
    label: 'Streak Street',
    kicker: 'Momentum phase',
    description: 'The free path opens up and starts asking for cleaner reads and better timing.',
  },
  2: {
    label: 'Showdown Circuit',
    kicker: 'Premium climb',
    description: 'Sharper traps, bigger rewards, and a clearer sense of personal build identity.',
  },
  3: {
    label: 'Pressure Run',
    kicker: 'Mid-season heat',
    description: 'Boss beats get louder, challenge cadence tightens, and reward reveals matter more.',
  },
  4: {
    label: 'Final Broadcast',
    kicker: 'Endgame sprint',
    description: 'High-stakes duels and prestige cosmetics framed like a finale run.',
  },
} as const;

type AvatarPreset = {
  id: string;
  name: string;
  vibe: string;
  patch: Pick<AvatarConfig, 'hairStyle' | 'hairColor' | 'eyeStyle' | 'mouthStyle' | 'outfitColor' | 'skinTone'>;
};

const preset = (
  id: string,
  name: string,
  vibe: string,
  hairStyle: AvatarHairStyle,
  hairColor: string,
  eyeStyle: AvatarEyeStyle,
  mouthStyle: AvatarMouthStyle,
  outfitColor: string,
  skinTone: AvatarConfig['skinTone'],
): AvatarPreset => ({
  id,
  name,
  vibe,
  patch: { hairStyle, hairColor, eyeStyle, mouthStyle, outfitColor, skinTone },
});

export const AVATAR_STYLE_PRESETS: AvatarPreset[] = [
  preset('spark-runner', 'Spark Runner', 'Upbeat hero energy with a readable silhouette.', 'quiff', '#2F3142', 'spark', 'grin', '#22D3EE', 'warm'),
  preset('night-tactician', 'Night Tactician', 'Sharper brows and cleaner contrast for boss runs.', 'side-part', '#111827', 'determined', 'smirk', '#0F172A', 'amber'),
  preset('glow-dreamer', 'Glow Dreamer', 'Soft charm with a brighter face read and clean framing.', 'long-waves', '#D8C8A8', 'soft', 'smile', '#A855F7', 'porcelain'),
  preset('arena-maverick', 'Arena Maverick', 'Punchy attitude with louder color and stronger stage presence.', 'wolf-cut', '#A73A6F', 'intense', 'open', '#EF4444', 'golden'),
];

export function getFeaturedShopItems(items: ShopItem[], credits: number) {
  const sorted = [...items].sort((a, b) => {
    const score = (item: ShopItem) => {
      if (item.isFreebie && !item.owned) return 100;
      if (!item.owned && item.price <= credits && item.rarity === 'epic') return 95;
      if (!item.owned && item.price <= credits && item.rarity === 'rare') return 88;
      if (!item.owned && item.price <= credits) return 82;
      if (!item.owned && item.rarity === 'epic') return 74;
      if (!item.owned && item.rarity === 'rare') return 66;
      if (item.owned && !item.equipped) return 58;
      return 10;
    };

    return score(b) - score(a) || b.price - a.price || a.name.localeCompare(b.name);
  });

  return sorted.slice(0, 3);
}
