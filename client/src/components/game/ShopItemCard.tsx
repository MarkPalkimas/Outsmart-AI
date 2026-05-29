import type { MouseEvent } from 'react';
import type { AvatarConfig, ShopItem } from '../../api/endpoints';
import { applyShopItemPreview, SLOT_LABELS } from '../../game/avatarCatalog';
import { RARITY_META } from '../../game/presentation';
import AvatarPreview from './AvatarPreview';

interface ShopItemCardProps {
  item: ShopItem;
  avatar: AvatarConfig;
  credits: number;
  selected?: boolean;
  onSelect?: (itemId: string) => void;
  onHoverStart?: (itemId: string) => void;
  onHoverEnd?: () => void;
  onBuy?: (itemId: string) => void;
  onEquip?: (itemId: string) => void;
  isBusy?: boolean;
}

export default function ShopItemCard({
  item,
  avatar,
  credits,
  selected = false,
  onSelect,
  onHoverStart,
  onHoverEnd,
  onBuy,
  onEquip,
  isBusy = false,
}: ShopItemCardProps) {
  const previewAvatar = applyShopItemPreview(avatar, item);
  const rarity = RARITY_META[item.rarity];
  const affordable = item.price <= credits;

  const action = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (item.owned) {
      onEquip?.(item.id);
      return;
    }

    onBuy?.(item.id);
  };

  return (
    <button
      type="button"
      onClick={() => onSelect?.(item.id)}
      onMouseEnter={() => onHoverStart?.(item.id)}
      onMouseLeave={() => onHoverEnd?.()}
      className="dashboard-panel w-full p-4 text-left transition-all duration-200 hover:-translate-y-1 active:scale-[0.99]"
      style={selected
        ? {
            borderColor: 'rgba(168,85,247,0.3)',
            background: 'linear-gradient(180deg, rgba(46,23,92,0.98), rgba(26,11,60,0.96))',
            boxShadow: '0 20px 36px rgba(0,0,0,0.28), 0 0 0 1px rgba(168,85,247,0.1)',
          }
        : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-base font-black tracking-tight text-text-primary">{item.name}</p>
            {item.isFreebie && (
              <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(34,197,94,0.14)', borderColor: 'rgba(34,197,94,0.24)', color: '#86EFAC' }}>
                Free
              </span>
            )}
            {selected && (
              <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(34,211,238,0.14)', borderColor: 'rgba(34,211,238,0.24)', color: '#67E8F9' }}>
                Spotlight
              </span>
            )}
          </div>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            {item.collection} • {SLOT_LABELS[item.slot]}
          </p>
        </div>
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
          style={{ background: rarity.chip, color: rarity.text, border: `1px solid ${rarity.glow}` }}
        >
          {rarity.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-3 rounded-[1.3rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(36,18,77,0.82)' }}>
        <div className="flex items-center justify-center rounded-[1.1rem] border px-2 py-1" style={{ borderColor: `${item.color}45`, background: `${item.color}1e` }}>
          <AvatarPreview avatar={previewAvatar} size="tile" crop="head" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{rarity.eyebrow}</p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-text-primary">{item.preview}</p>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary">{item.description}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">Price</p>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-lg font-black text-text-primary">{item.price === 0 ? 'Free' : `${item.price} cr`}</p>
            {!item.owned && !affordable && (
              <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ background: 'rgba(251,113,133,0.12)', borderColor: 'rgba(251,113,133,0.22)', color: '#FDA4AF' }}>
                Need more
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={action}
          disabled={isBusy || (item.owned && item.equipped)}
          className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${item.owned && !item.equipped ? 'hover:bg-primary-dark hover:text-[#0A001F]' : ''}`}
          style={item.owned
            ? item.equipped
              ? { background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }
              : { background: '#A855F7', color: 'white' }
            : { background: 'linear-gradient(135deg, #A855F7, #22D3EE)', color: '#fff', boxShadow: '0 12px 26px rgba(168,85,247,0.18)' }}
        >
          {item.owned ? (item.equipped ? 'Equipped' : 'Equip') : isBusy ? 'Buying...' : item.price === 0 ? 'Claim' : 'Buy'}
        </button>
      </div>
    </button>
  );
}
