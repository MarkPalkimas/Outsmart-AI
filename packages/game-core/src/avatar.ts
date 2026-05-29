import type { AvatarBaseOptions, AvatarConfig } from './types';

export const DEFAULT_AVATAR: AvatarConfig = {
  skinTone: 'warm',
  hairStyle: 'fade',
  hairColor: '#2F3142',
  eyeStyle: 'focused',
  mouthStyle: 'smile',
  outfitColor: '#5B5CF0',
  hatItemId: null,
  accessoryItemId: null,
  outfitItemId: null,
  frameItemId: null,
  chatEffectItemId: null,
};

export const AVATAR_BASE_OPTIONS: AvatarBaseOptions = {
  skinTones: [
    { id: 'porcelain', label: 'Porcelain', color: '#F8D8C4' },
    { id: 'warm', label: 'Warm', color: '#E8B88A' },
    { id: 'golden', label: 'Golden', color: '#D8A36D' },
    { id: 'amber', label: 'Amber', color: '#B97A4F' },
    { id: 'deep', label: 'Deep', color: '#8D5838' },
    { id: 'rich', label: 'Rich', color: '#603A26' },
  ],
  hairStyles: [
    { id: 'buzz', label: 'Buzz', group: 'masculine', preview: 'Minimal close cut' },
    { id: 'fade', label: 'Fade', group: 'masculine', preview: 'Sharper sides with volume' },
    { id: 'side-part', label: 'Side Part', group: 'masculine', preview: 'Classic clean split' },
    { id: 'quiff', label: 'Quiff', group: 'masculine', preview: 'Lifted front volume' },
    { id: 'caesar', label: 'Caesar', group: 'masculine', preview: 'Short fringe crop' },
    { id: 'pixie', label: 'Pixie', group: 'feminine', preview: 'Short sculpted crown with a soft side sweep' },
    { id: 'long-straight', label: 'Long Straight', group: 'feminine', preview: 'Long vertical fall behind the face' },
    { id: 'bob', label: 'Bob', group: 'feminine', preview: 'Rounded chin-length cut' },
    { id: 'long-waves', label: 'Long Waves', group: 'feminine', preview: 'Wide flowing curve silhouette' },
    { id: 'ponytail', label: 'Ponytail', group: 'feminine', preview: 'Pulled back with a visible tail' },
    { id: 'bun', label: 'Bun', group: 'feminine', preview: 'Compact knot above the head line' },
    { id: 'braids', label: 'Braids', group: 'neutral', preview: 'Twin front braids with a clean framed face' },
    { id: 'afro', label: 'Afro', group: 'neutral', preview: 'Rounded crown volume with a strong readable silhouette' },
    { id: 'curly-puff', label: 'Curly Puff', group: 'neutral', preview: 'Expanded cloud-like rounded volume' },
    { id: 'shag', label: 'Shag', group: 'neutral', preview: 'Uneven layered edge with messy texture' },
    { id: 'wolf-cut', label: 'Wolf Cut', group: 'neutral', preview: 'Crowned top volume with broken layered edges' },
  ],
  hairColors: [
    { id: '#111827', label: 'Ink', color: '#111827' },
    { id: '#2F3142', label: 'Midnight', color: '#2F3142' },
    { id: '#5A3B29', label: 'Chestnut', color: '#5A3B29' },
    { id: '#7B4E2B', label: 'Mahogany', color: '#7B4E2B' },
    { id: '#8C5E34', label: 'Bronze', color: '#8C5E34' },
    { id: '#B88958', label: 'Honey', color: '#B88958' },
    { id: '#C8A068', label: 'Sand', color: '#C8A068' },
    { id: '#D8C8A8', label: 'Ash Blonde', color: '#D8C8A8' },
    { id: '#5C4D87', label: 'Iris', color: '#5C4D87' },
    { id: '#A73A6F', label: 'Berry', color: '#A73A6F' },
  ],
  eyeStyles: [
    { id: 'calm', label: 'Calm', preview: 'Soft arc with easy spacing' },
    { id: 'focused', label: 'Focused', preview: 'Compact set with tighter brows' },
    { id: 'playful', label: 'Playful', preview: 'Lifted shape with brighter spacing' },
    { id: 'intense', label: 'Intense', preview: 'Sharp narrow eyes with stronger angle' },
    { id: 'wide', label: 'Wide', preview: 'Larger round eyes set farther apart' },
    { id: 'sleepy', label: 'Sleepy', preview: 'Low lids with flatter brows' },
    { id: 'spark', label: 'Spark', preview: 'Small bright eyes with a light glint' },
    { id: 'determined', label: 'Determined', preview: 'Angled eyes with firmer brow line' },
    { id: 'soft', label: 'Soft', preview: 'Gentle rounded eyes with light brows' },
    { id: 'wink', label: 'Wink', preview: 'One open eye and one closed line' },
  ],
  mouthStyles: [
    { id: 'smile', label: 'Smile', preview: 'Friendly curve' },
    { id: 'grin', label: 'Grin', preview: 'Bigger upbeat grin' },
    { id: 'neutral', label: 'Neutral', preview: 'Clean straight line' },
    { id: 'open', label: 'Open', preview: 'Slightly open mouth' },
    { id: 'frown', label: 'Frown', preview: 'Downturned expression' },
    { id: 'smirk', label: 'Smirk', preview: 'Asymmetric confidence' },
    { id: 'laugh', label: 'Laugh', preview: 'Open happy laugh' },
    { id: 'surprised', label: 'Surprised', preview: 'Rounded reaction' },
    { id: 'heart', label: 'Heart', preview: 'Soft pout' },
    { id: 'bite', label: 'Lip Bite', preview: 'Small playful bite' },
  ],
  outfitColors: [
    { id: '#5B5CF0', label: 'Electric Violet', color: '#5B5CF0' },
    { id: '#3D7BFF', label: 'Sky Blue', color: '#3D7BFF' },
    { id: '#7C3AED', label: 'Iris', color: '#7C3AED' },
    { id: '#0F172A', label: 'Midnight', color: '#0F172A' },
    { id: '#E35D8F', label: 'Rose', color: '#E35D8F' },
    { id: '#EF4444', label: 'Crimson', color: '#EF4444' },
    { id: '#10B981', label: 'Mint', color: '#10B981' },
    { id: '#F59E0B', label: 'Amber', color: '#F59E0B' },
    { id: '#14B8A6', label: 'Teal', color: '#14B8A6' },
    { id: '#64748B', label: 'Slate', color: '#64748B' },
  ],
};

export function normalizeAvatarConfig(input?: Partial<AvatarConfig> | null): AvatarConfig {
  const rawHairStyle = (input as { hairStyle?: string } | null | undefined)?.hairStyle;
  const normalizedHairStyle = rawHairStyle === 'soft-crop'
    ? 'fade'
    : rawHairStyle === 'coil-puff'
    ? 'curly-puff'
    : rawHairStyle;
  const isKnownHairStyle = AVATAR_BASE_OPTIONS.hairStyles.some((option) => option.id === normalizedHairStyle);

  return {
    ...DEFAULT_AVATAR,
    ...(input ?? {}),
    hairStyle: isKnownHairStyle ? normalizedHairStyle as AvatarConfig['hairStyle'] : DEFAULT_AVATAR.hairStyle,
    hatItemId: input?.hatItemId ?? null,
    accessoryItemId: input?.accessoryItemId ?? null,
    outfitItemId: input?.outfitItemId ?? null,
    frameItemId: input?.frameItemId ?? null,
    chatEffectItemId: input?.chatEffectItemId ?? null,
  };
}
