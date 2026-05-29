import type { AvatarConfig, ShopItem } from '../api/endpoints';

export const SKIN_TONE_MAP = {
  porcelain: '#F8D8C4',
  warm: '#E8B88A',
  golden: '#D8A36D',
  amber: '#B97A4F',
  deep: '#8D5838',
  rich: '#603A26',
} as const;

export const COLLECTION_COLOR_MAP: Record<string, string> = {
  starter: '#6D6BFF',
  nebula: '#5B5CF0',
  glacier: '#3D7BFF',
  rose: '#E35D8F',
  ember: '#EF4444',
  mint: '#10B981',
  amber: '#F59E0B',
  teal: '#14B8A6',
  midnight: '#0F172A',
  iris: '#7C3AED',
  lilac: '#A78BFA',
  graphite: '#334155',
  aurora: '#2563EB',
  free: '#93C5FD',
};

export const SLOT_LABELS = {
  hat: 'Hat',
  accessory: 'Accessory',
  outfit: 'Outfit',
  frame: 'Frame',
  chatEffect: 'Chat Effect',
} as const;

export function resolveCollectionColor(itemId: string | null, fallback: string) {
  if (!itemId) return fallback;
  const [, collection] = itemId.split('-');
  return COLLECTION_COLOR_MAP[collection] ?? fallback;
}

export function applyAvatarPatch(avatar: AvatarConfig, patch: Partial<AvatarConfig>): AvatarConfig {
  return {
    ...avatar,
    ...patch,
  };
}

export function applyShopItemPreview(avatar: AvatarConfig, item: Pick<ShopItem, 'id' | 'slot'> | null | undefined): AvatarConfig {
  if (!item) return avatar;

  if (item.slot === 'hat') return { ...avatar, hatItemId: item.id };
  if (item.slot === 'accessory') return { ...avatar, accessoryItemId: item.id };
  if (item.slot === 'outfit') return { ...avatar, outfitItemId: item.id };
  if (item.slot === 'frame') return { ...avatar, frameItemId: item.id };
  if (item.slot === 'chatEffect') return { ...avatar, chatEffectItemId: item.id };

  return avatar;
}
