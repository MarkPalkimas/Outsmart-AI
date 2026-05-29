import type { MouseEvent } from 'react';
import type { AvatarConfig, ShopItem } from '../../api/endpoints';
import { applyShopItemPreview, SLOT_LABELS } from '../../game/avatarCatalog';
import { RARITY_META } from '../../game/presentation';
import AvatarPreview from './AvatarPreview';

interface LockerItemCardProps {
  item: ShopItem;
  avatar: AvatarConfig;
  selected?: boolean;
  onSelect?: (itemId: string) => void;
  onHoverStart?: (itemId: string) => void;
  onHoverEnd?: () => void;
  onEquip: (itemId: string) => void;
  isBusy?: boolean;
}

export default function LockerItemCard({
  item,
  avatar,
  selected = false,
  onSelect,
  onHoverStart,
  onHoverEnd,
  onEquip,
  isBusy = false,
}: LockerItemCardProps) {
  const previewAvatar = applyShopItemPreview(avatar, item);
  const rarity = RARITY_META[item.rarity];

  const handleEquip = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onEquip(item.id);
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
        <div>
          <p className="text-base font-black tracking-tight text-text-primary">{item.name}</p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            {item.collection} • {SLOT_LABELS[item.slot]}
          </p>
        </div>
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
          style={item.equipped
            ? { background: 'rgba(168,85,247,0.16)', color: '#F5E8FF', border: '1px solid rgba(168,85,247,0.24)' }
            : { background: rarity.chip, color: rarity.text, border: `1px solid ${rarity.glow}` }}
        >
          {item.equipped ? 'Equipped' : rarity.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-3 rounded-[1.3rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(36,18,77,0.82)' }}>
        <div className="flex items-center justify-center rounded-[1.1rem] border px-2 py-1" style={{ borderColor: `${item.color}45`, background: `${item.color}1e` }}>
          <AvatarPreview avatar={previewAvatar} size="tile" crop="head" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{rarity.eyebrow}</p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-text-primary">{item.preview}</p>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">{item.description}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleEquip}
        disabled={isBusy || item.equipped}
        className={`mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${item.equipped ? '' : 'hover:bg-primary-dark hover:text-[#0A001F]'}`}
        style={item.equipped
          ? { background: 'rgba(26,11,60,0.88)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }
          : { background: '#A855F7', color: 'white' }}
      >
        {item.equipped ? 'Already Equipped' : 'Equip This'}
      </button>
    </button>
  );
}
