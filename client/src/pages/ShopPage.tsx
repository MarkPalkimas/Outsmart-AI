import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { equipAvatarItem, getShop, purchaseShopItem } from '../api/endpoints';
import { applyShopItemPreview, SLOT_LABELS } from '../game/avatarCatalog';
import { COLLECTION_STORIES, RARITY_META, getFeaturedShopItems } from '../game/presentation';
import AvatarPreview from '../components/game/AvatarPreview';
import ShopItemCard from '../components/game/ShopItemCard';
import { useGame } from '../context/GameContext';
import { useUI } from '../context/UIContext';

const SLOT_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'frame', label: 'Frames' },
  { key: 'hat', label: 'Hats' },
  { key: 'accessory', label: 'Accessories' },
  { key: 'outfit', label: 'Outfits' },
  { key: 'chatEffect', label: 'Effects' },
] as const;

const RARITY_FILTERS = ['all', 'starter', 'common', 'rare', 'epic'] as const;
const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-low', label: 'Price Low' },
  { key: 'price-high', label: 'Price High' },
  { key: 'name', label: 'Name' },
] as const;

export default function ShopPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { profile, setProfile } = useGame();
  const { addToast } = useUI();
  const [slotFilter, setSlotFilter] = useState<(typeof SLOT_FILTERS)[number]['key']>('all');
  const [rarityFilter, setRarityFilter] = useState<(typeof RARITY_FILTERS)[number]>('all');
  const [sortBy, setSortBy] = useState<(typeof SORT_OPTIONS)[number]['key']>('featured');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['shop'],
    queryFn: getShop,
  });

  const purchaseMutation = useMutation({
    mutationFn: purchaseShopItem,
    onSuccess: ({ purchasedItemId, profile: nextProfile }) => {
      setProfile(nextProfile);
      queryClient.invalidateQueries({ queryKey: ['shop'] });
      queryClient.invalidateQueries({ queryKey: ['locker'] });
      const item = data?.items.find((entry) => entry.id === purchasedItemId);
      addToast({ type: 'info', message: item ? `Purchased ${item.name}` : `Purchased ${purchasedItemId}` });
    },
  });

  const equipMutation = useMutation({
    mutationFn: equipAvatarItem,
    onSuccess: ({ profile: nextProfile }) => {
      setProfile(nextProfile);
      queryClient.invalidateQueries({ queryKey: ['shop'] });
      queryClient.invalidateQueries({ queryKey: ['locker'] });
      addToast({ type: 'info', message: 'Avatar updated' });
    },
  });

  const collections = useMemo(() => {
    const set = new Set((data?.items ?? []).map((item) => item.collection));
    return ['all', ...Array.from(set)];
  }, [data?.items]);

  const featuredItems = useMemo(() => getFeaturedShopItems(data?.items ?? [], data?.credits ?? 0), [data?.credits, data?.items]);

  const filteredItems = useMemo(() => {
    const source = [...(data?.items ?? [])].filter((item) => {
      if (slotFilter !== 'all' && item.slot !== slotFilter) return false;
      if (rarityFilter !== 'all' && item.rarity !== rarityFilter) return false;
      if (collectionFilter !== 'all' && item.collection !== collectionFilter) return false;
      if (search.trim()) {
        const haystack = `${item.name} ${item.collection} ${item.slot} ${item.description}`.toLowerCase();
        if (!haystack.includes(search.trim().toLowerCase())) return false;
      }
      return true;
    });

    if (sortBy === 'price-low') {
      source.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    } else if (sortBy === 'price-high') {
      source.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    } else if (sortBy === 'name') {
      source.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      source.sort((a, b) => {
        const score = (item: typeof a) => {
          if (item.isFreebie && !item.owned) return 5;
          if (!item.owned && item.price <= (data?.credits ?? 0) && item.rarity === 'epic') return 4.5;
          if (!item.owned && item.price <= (data?.credits ?? 0)) return 4;
          if (item.rarity === 'epic') return 3;
          if (item.rarity === 'rare') return 2;
          return 1;
        };
        return score(b) - score(a) || a.price - b.price;
      });
    }

    return source;
  }, [collectionFilter, data?.credits, data?.items, rarityFilter, search, slotFilter, sortBy]);

  useEffect(() => {
    if (!filteredItems.length) {
      setSelectedItemId(null);
      return;
    }

    if (!selectedItemId || !filteredItems.some((item) => item.id === selectedItemId)) {
      setSelectedItemId(filteredItems[0].id);
    }
  }, [filteredItems, selectedItemId]);

  const summary = useMemo(() => {
    const items = data?.items ?? [];
    return {
      owned: items.filter((item) => item.owned).length,
      equipped: items.filter((item) => item.equipped).length,
      affordable: items.filter((item) => !item.owned && item.price <= (data?.credits ?? 0)).length,
      collections: new Set(items.map((item) => item.collection)).size,
    };
  }, [data?.credits, data?.items]);

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-7 w-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  const liveItemId = hoveredItemId ?? selectedItemId;
  const spotlightItem = filteredItems.find((item) => item.id === liveItemId) ?? featuredItems[0];
  const spotlightMeta = spotlightItem ? COLLECTION_STORIES[spotlightItem.collection] : undefined;
  const previewAvatar = spotlightItem ? applyShopItemPreview(profile.avatar, spotlightItem) : profile.avatar;
  const spotlightRarity = spotlightItem ? RARITY_META[spotlightItem.rarity] : null;
  const busy = purchaseMutation.isPending || equipMutation.isPending;

  const resetFilters = () => {
    setSlotFilter('all');
    setRarityFilter('all');
    setCollectionFilter('all');
    setSortBy('featured');
    setSearch('');
  };

  return (
    <div className="dashboard-shell">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-panel overflow-hidden p-0">
          <div className="grid gap-6 p-6 md:p-7 xl:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Shop</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-text-primary">Cosmetic Market</h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
                Built like a real cosmetics flow now: featured drops up front, a live avatar spotlight on the right, cleaner filters, and fast compare-before-you-buy browsing.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <div className="rounded-full border px-4 py-2 text-sm font-black" style={{ background: 'rgba(168,85,247,0.16)', borderColor: 'rgba(168,85,247,0.26)', color: '#F5E8FF' }}>
                  {data?.credits ?? 0} credits
                </div>
                <button
                  onClick={() => navigate('/locker')}
                  className="rounded-2xl border px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-primary-dark hover:text-primary-dark"
                  style={{ borderColor: 'rgba(59,30,104,0.9)', background: 'rgba(26,11,60,0.82)' }}
                >
                  Open Locker
                </button>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Owned', value: summary.owned },
                  { label: 'Equipped', value: summary.equipped },
                  { label: 'Affordable', value: summary.affordable },
                  { label: 'Collections', value: summary.collections },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.3rem] border p-4"
                    style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                    <p className="mt-2 text-2xl font-black text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border p-5 md:p-6" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'linear-gradient(180deg, rgba(36,18,77,0.96), rgba(26,11,60,0.96))' }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Featured Drops</p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">Best next pickups</h2>
                </div>
                <span className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ background: 'rgba(34,211,238,0.14)', borderColor: 'rgba(34,211,238,0.26)', color: '#67E8F9' }}>
                  Curated
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                {featuredItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    className="rounded-[1.35rem] border px-4 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    style={selectedItemId === item.id
                      ? { borderColor: 'rgba(168,85,247,0.3)', background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(34,211,238,0.12))' }
                      : { borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.82)' }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-black text-text-primary">{item.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">{item.preview}</p>
                      </div>
                      <span className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: RARITY_META[item.rarity].chip, borderColor: RARITY_META[item.rarity].glow, color: RARITY_META[item.rarity].text }}>
                        {RARITY_META[item.rarity].label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-4 self-start xl:sticky xl:top-24">
            {spotlightItem && spotlightRarity && (
              <div className="dashboard-panel overflow-hidden p-0">
                <div className="relative overflow-hidden p-6">
                  <div className="absolute -right-12 top-0 h-40 w-40 rounded-full blur-3xl" style={{ background: spotlightRarity.glow }} />
                  <div className="absolute left-0 top-10 h-32 w-32 rounded-full blur-3xl" style={{ background: `${spotlightItem.color}33` }} />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Spotlight Preview</p>
                        <h2 className="mt-2 text-3xl font-black tracking-tight text-text-primary">{spotlightItem.name}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{spotlightMeta?.pitch ?? spotlightItem.description}</p>
                      </div>
                      <span className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ background: spotlightRarity.chip, borderColor: spotlightRarity.glow, color: spotlightRarity.text }}>
                        {spotlightRarity.eyebrow}
                      </span>
                    </div>

                    <div className="mt-6 rounded-[2rem] border px-4 py-6" style={{ borderColor: `${spotlightItem.color}55`, background: 'linear-gradient(180deg, rgba(26,11,60,0.72), rgba(36,18,77,0.84))' }}>
                      <div className="absolute inset-x-10 mt-20 h-12 rounded-full blur-3xl" style={{ background: `${spotlightItem.color}38` }} />
                      <div className="relative flex justify-center">
                        <AvatarPreview avatar={previewAvatar} size="lg" animateOnChange className="scale-[1.08]" />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.8)' }}>
                        {SLOT_LABELS[spotlightItem.slot]}
                      </span>
                      <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.8)' }}>
                        {spotlightMeta?.tag ?? spotlightItem.collection}
                      </span>
                      <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.8)' }}>
                        {spotlightItem.price === 0 ? 'Free pickup' : `${spotlightItem.price} credits`}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Collection', value: spotlightItem.collection },
                        { label: 'Status', value: spotlightItem.owned ? (spotlightItem.equipped ? 'Equipped' : 'Owned') : spotlightItem.price <= (data?.credits ?? 0) ? 'Can buy now' : 'Locked by credits' },
                        { label: 'Preview', value: spotlightItem.preview },
                      ].map((entry) => (
                        <div key={entry.label} className="rounded-[1.25rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">{entry.label}</p>
                          <p className="mt-2 text-sm font-black text-text-primary">{entry.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">Action</p>
                        <p className="mt-1 text-lg font-black text-text-primary">{spotlightItem.price === 0 ? 'Free' : `${spotlightItem.price} cr`}</p>
                      </div>
                      {spotlightItem.owned ? (
                        <button
                          onClick={() => equipMutation.mutate(spotlightItem.id)}
                          disabled={busy || spotlightItem.equipped}
                          className={`rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${spotlightItem.equipped ? '' : 'hover:bg-primary-dark hover:text-[#0A001F]'}`}
                          style={spotlightItem.equipped
                            ? { background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }
                            : { background: '#A855F7', color: 'white' }}
                        >
                          {spotlightItem.equipped ? 'Already Equipped' : 'Equip This Look'}
                        </button>
                      ) : (
                        <button
                          onClick={() => purchaseMutation.mutate(spotlightItem.id)}
                          disabled={busy}
                          className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] active:scale-[0.98]"
                        >
                          {busy ? 'Processing...' : spotlightItem.price === 0 ? 'Claim Free Item' : 'Buy Now'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </aside>

          <div className="space-y-5">
            <section className="dashboard-panel p-4 md:p-5">
              <div className="grid gap-4 lg:grid-cols-[1.2fr_auto_auto] lg:items-center">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search collection, item, or slot"
                  className="input"
                />

                <div className="flex flex-wrap gap-2">
                  {SLOT_FILTERS.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setSlotFilter(filter.key)}
                      className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                      style={slotFilter === filter.key
                        ? { background: 'rgba(168,85,247,0.16)', color: '#F5E8FF', borderColor: 'rgba(168,85,247,0.3)' }
                        : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as (typeof SORT_OPTIONS)[number]['key'])}
                  className="input lg:max-w-[10.5rem]"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.key} value={option.key}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {RARITY_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setRarityFilter(filter)}
                      className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                      style={rarityFilter === filter
                        ? { background: 'rgba(34,211,238,0.14)', color: '#67E8F9', borderColor: 'rgba(34,211,238,0.28)' }
                        : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <button
                  onClick={resetFilters}
                  className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{ background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                >
                  Reset
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {collections.map((collection) => (
                  <button
                    key={collection}
                    onClick={() => setCollectionFilter(collection)}
                    className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                    style={collectionFilter === collection
                      ? { background: 'rgba(168,85,247,0.16)', color: '#F5E8FF', borderColor: 'rgba(168,85,247,0.28)' }
                      : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                  >
                    {collection}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                  {filteredItems.length} items in view
                </span>
                {slotFilter !== 'all' && (
                  <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                    {SLOT_FILTERS.find((filter) => filter.key === slotFilter)?.label}
                  </span>
                )}
                {collectionFilter !== 'all' && (
                  <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                    {collectionFilter}
                  </span>
                )}
                {rarityFilter !== 'all' && (
                  <span className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                    {rarityFilter}
                  </span>
                )}
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              {isLoading
                ? Array.from({ length: 6 }, (_, index) => <div key={index} className="dashboard-panel h-72 animate-pulse" />)
                : filteredItems.map((item) => (
                  <ShopItemCard
                    key={item.id}
                    item={item}
                    avatar={profile.avatar}
                    credits={data?.credits ?? 0}
                    selected={item.id === selectedItemId}
                    onSelect={setSelectedItemId}
                    onHoverStart={setHoveredItemId}
                    onHoverEnd={() => setHoveredItemId(null)}
                    onBuy={(itemId) => purchaseMutation.mutate(itemId)}
                    onEquip={(itemId) => equipMutation.mutate(itemId)}
                    isBusy={busy}
                  />
                ))}
            </section>

            {!isLoading && filteredItems.length === 0 && (
              <div className="dashboard-panel p-10 text-center">
                <p className="text-lg font-black text-text-primary">No items match that filter.</p>
                <p className="mt-2 text-sm text-text-secondary">Try another collection, rarity, or search term.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
