import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { equipAvatarItem, getLocker } from '../api/endpoints';
import { applyShopItemPreview, SLOT_LABELS } from '../game/avatarCatalog';
import { COLLECTION_STORIES, RARITY_META } from '../game/presentation';
import AvatarPreview from '../components/game/AvatarPreview';
import LockerItemCard from '../components/game/LockerItemCard';
import { useGame } from '../context/GameContext';
import { useUI } from '../context/UIContext';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'frame', label: 'Frames' },
  { key: 'hat', label: 'Hats' },
  { key: 'accessory', label: 'Accessories' },
  { key: 'outfit', label: 'Outfits' },
  { key: 'chatEffect', label: 'Effects' },
] as const;

export default function LockerPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { profile, setProfile } = useGame();
  const { addToast } = useUI();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['locker'],
    queryFn: getLocker,
  });

  const equipMutation = useMutation({
    mutationFn: equipAvatarItem,
    onSuccess: ({ profile: nextProfile }) => {
      setProfile(nextProfile);
      queryClient.invalidateQueries({ queryKey: ['locker'] });
      queryClient.invalidateQueries({ queryKey: ['shop'] });
      addToast({ type: 'info', message: 'Avatar updated' });
    },
  });

  const collections = useMemo(() => {
    const set = new Set((data?.items ?? []).map((item) => item.collection));
    return ['all', ...Array.from(set)];
  }, [data?.items]);

  const filteredItems = useMemo(() => {
    const source = data?.items ?? [];
    return source
      .filter((item) => {
        if (filter !== 'all' && item.slot !== filter) return false;
        if (collectionFilter !== 'all' && item.collection !== collectionFilter) return false;
        if (search.trim()) {
          const haystack = `${item.name} ${item.collection} ${item.slot} ${item.description}`.toLowerCase();
          if (!haystack.includes(search.trim().toLowerCase())) return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.equipped) - Number(a.equipped) || a.collection.localeCompare(b.collection) || a.name.localeCompare(b.name));
  }, [collectionFilter, data?.items, filter, search]);

  useEffect(() => {
    if (!filteredItems.length) {
      setSelectedItemId(null);
      return;
    }

    if (!selectedItemId || !filteredItems.some((item) => item.id === selectedItemId)) {
      setSelectedItemId(filteredItems[0].id);
    }
  }, [filteredItems, selectedItemId]);

  const equippedItems = useMemo(() => (data?.items ?? []).filter((item) => item.equipped), [data?.items]);

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-7 w-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  const spotlightItem = filteredItems.find((item) => item.id === (hoveredItemId ?? selectedItemId)) ?? equippedItems[0];
  const spotlightMeta = spotlightItem ? COLLECTION_STORIES[spotlightItem.collection] : undefined;
  const previewAvatar = spotlightItem ? applyShopItemPreview(profile.avatar, spotlightItem) : profile.avatar;
  const spotlightRarity = spotlightItem ? RARITY_META[spotlightItem.rarity] : null;

  return (
    <div className="dashboard-shell">
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <section className="dashboard-panel p-6 md:p-7">
          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr] xl:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Locker</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-text-primary">Owned Cosmetics</h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
                The locker is now the quick-change room: no prices, no noise, just your collected pieces, a live portrait stage, and fast equipping.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Owned', value: data?.items.length ?? 0 },
                  { label: 'Equipped', value: equippedItems.length },
                  { label: 'Collections', value: collections.length - 1 },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.25rem] border p-4"
                    style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                    <p className="mt-2 text-2xl font-black text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('/avatar')}
                  className="rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-primary-dark hover:text-primary-dark"
                  style={{ borderColor: 'rgba(59,30,104,0.9)', background: 'rgba(26,11,60,0.82)' }}
                >
                  Creator
                </button>
                <button onClick={() => navigate('/shop')} className="rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-primary-dark hover:text-[#0A001F]">
                  Open Shop
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border p-5 md:p-6" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'linear-gradient(180deg, rgba(36,18,77,0.96), rgba(26,11,60,0.96))' }}>
              <div className="flex items-start gap-4">
                <AvatarPreview avatar={profile.avatar} size="lg" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Current Loadout</p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-text-primary">What you wear everywhere</h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    Equipped cosmetics carry into the hub, duel intros, and chat portraits, so the locker is where the identity tightens up.
                  </p>
                </div>
              </div>

              {equippedItems.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {equippedItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                      style={{ borderColor: `${item.color}55`, background: `${item.color}22`, color: '#F9FAFB' }}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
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
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Preview Stage</p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-text-primary">{spotlightItem.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{spotlightMeta?.pitch ?? spotlightItem.description}</p>

                    <div className="mt-6 rounded-[2rem] border px-4 py-6" style={{ borderColor: `${spotlightItem.color}55`, background: 'linear-gradient(180deg, rgba(26,11,60,0.72), rgba(36,18,77,0.84))' }}>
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
                    </div>

                    <button
                      onClick={() => equipMutation.mutate(spotlightItem.id)}
                      disabled={equipMutation.isPending || spotlightItem.equipped}
                      className={`mt-5 w-full rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${spotlightItem.equipped ? '' : 'hover:bg-primary-dark hover:text-[#0A001F]'}`}
                      style={spotlightItem.equipped
                        ? { background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }
                        : { background: '#A855F7', color: 'white' }}
                    >
                      {spotlightItem.equipped ? 'Already Equipped' : 'Equip This Item'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </aside>

          <div className="space-y-5">
            <section className="dashboard-panel p-4 md:p-5">
              <div className="grid gap-4 lg:grid-cols-[1.1fr_auto] lg:items-center">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search owned cosmetics"
                  className="input"
                />

                <div className="flex flex-wrap gap-2">
                  {FILTERS.map((entry) => (
                    <button
                      key={entry.key}
                      onClick={() => setFilter(entry.key)}
                      className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                      style={filter === entry.key
                        ? { background: 'rgba(168,85,247,0.16)', color: '#F5E8FF', borderColor: 'rgba(168,85,247,0.3)' }
                        : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                    >
                      {entry.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {collections.map((collection) => (
                  <button
                    key={collection}
                    onClick={() => setCollectionFilter(collection)}
                    className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                    style={collectionFilter === collection
                      ? { background: 'rgba(34,211,238,0.14)', color: '#67E8F9', borderColor: 'rgba(34,211,238,0.26)' }
                      : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', borderColor: 'rgba(59,30,104,0.88)' }}
                  >
                    {collection}
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-2">
              {isLoading
                ? [1, 2, 3].map((item) => <div key={item} className="dashboard-panel h-72 animate-pulse" />)
                : filteredItems.map((item) => (
                  <LockerItemCard
                    key={item.id}
                    item={item}
                    avatar={profile.avatar}
                    selected={item.id === selectedItemId}
                    onSelect={setSelectedItemId}
                    onHoverStart={setHoveredItemId}
                    onHoverEnd={() => setHoveredItemId(null)}
                    onEquip={(itemId) => equipMutation.mutate(itemId)}
                    isBusy={equipMutation.isPending}
                  />
                ))}
            </section>

            {!isLoading && filteredItems.length === 0 && (
              <div className="dashboard-panel p-10 text-center">
                <p className="text-lg font-black text-text-primary">Nothing matches that view yet.</p>
                <p className="mt-2 text-sm text-text-secondary">Try another collection or open the Shop to pick up more items.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
