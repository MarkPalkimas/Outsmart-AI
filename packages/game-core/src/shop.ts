import type { ShopItem, ShopRarity } from './types';

type Collection = {
  id: string;
  label: string;
  color: string;
  accent: string;
};

const PRICE_BY_RARITY: Record<ShopRarity, number> = {
  starter: 0,
  common: 90,
  rare: 180,
  epic: 320,
};

const COLLECTIONS: Collection[] = [
  { id: 'nebula', label: 'Nebula', color: '#5B5CF0', accent: '#8B5CF6' },
  { id: 'glacier', label: 'Glacier', color: '#3D7BFF', accent: '#93C5FD' },
  { id: 'rose', label: 'Rose', color: '#E35D8F', accent: '#F9A8D4' },
  { id: 'ember', label: 'Ember', color: '#EF4444', accent: '#FB7185' },
  { id: 'mint', label: 'Mint', color: '#10B981', accent: '#6EE7B7' },
  { id: 'amber', label: 'Amber', color: '#F59E0B', accent: '#FCD34D' },
  { id: 'teal', label: 'Teal', color: '#14B8A6', accent: '#5EEAD4' },
  { id: 'midnight', label: 'Midnight', color: '#0F172A', accent: '#475569' },
  { id: 'iris', label: 'Iris', color: '#7C3AED', accent: '#C4B5FD' },
  { id: 'lilac', label: 'Lilac', color: '#A78BFA', accent: '#DDD6FE' },
  { id: 'graphite', label: 'Graphite', color: '#334155', accent: '#CBD5E1' },
  { id: 'aurora', label: 'Aurora', color: '#2563EB', accent: '#A855F7' },
];

function createItem(input: Omit<ShopItem, 'price'> & { price?: number }) {
  const price = input.price ?? PRICE_BY_RARITY[input.rarity];
  return { ...input, price };
}

const STARTER_ITEMS: ShopItem[] = [
  createItem({
    id: 'frame-starter-nebula',
    name: 'Nebula Starter Frame',
    slot: 'frame',
    rarity: 'starter',
    collection: 'Starter',
    description: 'A clean ring that makes the avatar card feel finished from day one.',
    preview: 'Soft premium ring',
    color: '#6D6BFF',
    isStarter: true,
  }),
  createItem({
    id: 'accessory-starter-clear',
    name: 'Clear Starter Specs',
    slot: 'accessory',
    rarity: 'starter',
    collection: 'Starter',
    description: 'Simple clear specs for a modern baseline look.',
    preview: 'Minimal clear lenses',
    color: '#94A3B8',
    isStarter: true,
  }),
];

const FREEBIE_ITEM: ShopItem = createItem({
  id: 'outfit-free-cloudline',
  name: 'Cloudline Tee',
  slot: 'outfit',
  rarity: 'common',
  collection: 'Starter',
  price: 0,
  description: 'A free pickup so new players can learn buying and equipping immediately.',
  preview: 'Relaxed cloudline top',
  color: '#93C5FD',
  isFreebie: true,
});

const GENERATED_ITEMS: ShopItem[] = COLLECTIONS.flatMap((collection, index) => {
  const common = index < 4 ? 'common' : index < 8 ? 'rare' : 'epic';
  const elevated = common === 'common' ? 'rare' : 'epic';

  return [
    createItem({
      id: `frame-${collection.id}-ring`,
      name: `${collection.label} Ring`,
      slot: 'frame',
      rarity: common,
      collection: collection.label,
      description: `Rounded ${collection.label.toLowerCase()} frame with a polished edge.`,
      preview: `${collection.label} ring`,
      color: collection.color,
    }),
    createItem({
      id: `frame-${collection.id}-edge`,
      name: `${collection.label} Edge`,
      slot: 'frame',
      rarity: elevated,
      collection: collection.label,
      description: `Sharper ${collection.label.toLowerCase()} border with a deeper finish.`,
      preview: `${collection.label} edge`,
      color: collection.accent,
    }),
    createItem({
      id: `hat-${collection.id}-cap`,
      name: `${collection.label} Cap`,
      slot: 'hat',
      rarity: common,
      collection: collection.label,
      description: `A casual cap cut in the ${collection.label.toLowerCase()} palette.`,
      preview: `${collection.label} cap`,
      color: collection.color,
    }),
    createItem({
      id: `hat-${collection.id}-visor`,
      name: `${collection.label} Visor`,
      slot: 'hat',
      rarity: elevated,
      collection: collection.label,
      description: `A sleek visor with a cleaner competitive silhouette.`,
      preview: `${collection.label} visor`,
      color: collection.accent,
    }),
    createItem({
      id: `accessory-${collection.id}-specs`,
      name: `${collection.label} Specs`,
      slot: 'accessory',
      rarity: common,
      collection: collection.label,
      description: `Lightweight frames with a tuned ${collection.label.toLowerCase()} accent.`,
      preview: `${collection.label} specs`,
      color: collection.color,
    }),
    createItem({
      id: `accessory-${collection.id}-lens`,
      name: `${collection.label} Lens`,
      slot: 'accessory',
      rarity: elevated,
      collection: collection.label,
      description: `A sharper monocle-style lens for a more tactical look.`,
      preview: `${collection.label} lens`,
      color: collection.accent,
    }),
    createItem({
      id: `outfit-${collection.id}-layer`,
      name: `${collection.label} Layer`,
      slot: 'outfit',
      rarity: common,
      collection: collection.label,
      description: `A clean upper layer with the ${collection.label.toLowerCase()} tone carrying the look.`,
      preview: `${collection.label} layer`,
      color: collection.color,
    }),
    createItem({
      id: `outfit-${collection.id}-jacket`,
      name: `${collection.label} Jacket`,
      slot: 'outfit',
      rarity: elevated,
      collection: collection.label,
      description: `A richer jacket treatment that looks stronger on the home hub and duel card.`,
      preview: `${collection.label} jacket`,
      color: collection.accent,
    }),
    createItem({
      id: `chat-effect-${collection.id}-pulse`,
      name: `${collection.label} Pulse`,
      slot: 'chatEffect',
      rarity: common === 'epic' ? 'epic' : 'rare',
      collection: collection.label,
      description: `A restrained ambient pulse for your portrait during chats and intro moments.`,
      preview: `${collection.label} pulse`,
      color: collection.color,
    }),
  ];
});

export const SHOP_ITEMS: ShopItem[] = [
  ...STARTER_ITEMS,
  FREEBIE_ITEM,
  ...GENERATED_ITEMS,
];

export const STARTER_ITEM_IDS = SHOP_ITEMS.filter((item) => item.isStarter).map((item) => item.id);

export function getShopItem(itemId: string) {
  return SHOP_ITEMS.find((item) => item.id === itemId);
}

function hashString(input: string) {
  let hash = 0;
  for (let index = 0; index < input.length; index += 1) {
    hash = ((hash << 5) - hash) + input.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function buildDateSeed(date: Date) {
  return [
    date.getUTCFullYear(),
    date.getUTCMonth() + 1,
    date.getUTCDate(),
  ].join('-');
}

function pickUniqueItems(pool: ShopItem[], count: number, seed: string) {
  if (pool.length <= count) return [...pool];
  const picked = new Set<number>();
  const items: ShopItem[] = [];
  let cursor = hashString(seed) % pool.length;

  while (items.length < count && picked.size < pool.length) {
    if (!picked.has(cursor)) {
      picked.add(cursor);
      items.push(pool[cursor]);
    }
    cursor = (cursor + 3) % pool.length;
  }

  return items;
}

export function getDailyShopRotation(date = new Date()) {
  const seed = buildDateSeed(date);
  const featuredPool = SHOP_ITEMS.filter((item) => item.slot !== 'chatEffect' && (item.rarity === 'epic' || item.rarity === 'rare'));
  const dailyPool = SHOP_ITEMS.filter((item) => !item.isStarter && !featuredPool.includes(item));
  const featured = pickUniqueItems(featuredPool, 4, `${seed}:featured`);
  const daily = pickUniqueItems(dailyPool, 6, `${seed}:daily`);
  return { featured, daily };
}
