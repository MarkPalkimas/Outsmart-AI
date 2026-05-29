import { useMemo, useState } from 'react';
import type { AvatarBaseOptions, AvatarConfig, ShopItem } from '../../api/endpoints';
import { applyAvatarPatch } from '../../game/avatarCatalog';
import { AVATAR_STYLE_PRESETS } from '../../game/presentation';
import AvatarCategoryTabs from './AvatarCategoryTabs';
import AvatarPreview from './AvatarPreview';
import CreatorOptionTile from './CreatorOptionTile';

interface AvatarEditorProps {
  avatar: AvatarConfig;
  options: AvatarBaseOptions;
  ownedItems: ShopItem[];
  onChange: (patch: Partial<AvatarConfig>) => void;
  onOpenLocker: () => void;
  onOpenShop: () => void;
  isSaving?: boolean;
}

type AvatarCategory = 'hair' | 'eyes' | 'mouth' | 'shirt' | 'skin';
type HairGroup = 'all' | 'masculine' | 'feminine' | 'neutral';

const CATEGORY_COPY: Record<AvatarCategory, { title: string; body: string; tip: string }> = {
  hair: {
    title: 'Hair sets the silhouette first',
    body: 'Choose the overall shape before touching color. The best avatars still read at a glance when the portrait gets small.',
    tip: 'Start with a shape family, then fine-tune the tone.',
  },
  eyes: {
    title: 'Eyes carry the personality',
    body: 'These options now push brow angle, lid shape, spacing, and sparkle harder so each face lands with a different mood.',
    tip: 'If the avatar feels flat, adjust eyes before anything else.',
  },
  mouth: {
    title: 'Expression closes the loop',
    body: 'Mouths should support the eyes instead of fighting them. Friendly, smug, tense, and surprised all change the read instantly.',
    tip: 'Pair sharper eyes with a simpler mouth for a cleaner expression.',
  },
  shirt: {
    title: 'Outfit color is your stage light',
    body: 'Use strong readable contrast so the character still looks deliberate on the dashboard, map, locker, and battle screen.',
    tip: 'Cool colors feel precise. Warm colors feel louder and more eventful.',
  },
  skin: {
    title: 'Tone anchors the whole palette',
    body: 'Set complexion against your hair and shirt to avoid muddy combinations and keep the face readable in motion.',
    tip: 'After changing skin tone, re-check hair color before locking the look.',
  },
};

function SelectionFilter({
  value,
  selected,
  onClick,
}: {
  value: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      style={selected
        ? {
            background: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(34,211,238,0.12))',
            color: '#F9FAFB',
            borderColor: 'rgba(168,85,247,0.3)',
            boxShadow: '0 14px 26px rgba(168,85,247,0.14)',
          }
        : {
            background: 'rgba(26,11,60,0.86)',
            color: '#CBD5E1',
            borderColor: 'rgba(59,30,104,0.88)',
          }}
    >
      {value}
    </button>
  );
}

function ColorChip({
  active,
  label,
  color,
  onClick,
}: {
  active: boolean;
  label: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-[1.25rem] border p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      style={active
        ? {
            borderColor: 'rgba(168,85,247,0.34)',
            background: 'linear-gradient(180deg, rgba(36,18,77,0.98), rgba(26,11,60,0.98))',
            boxShadow: '0 18px 32px rgba(0,0,0,0.28), 0 0 0 1px rgba(168,85,247,0.08)',
          }
        : {
            borderColor: 'rgba(59,30,104,0.88)',
            background: 'rgba(26,11,60,0.88)',
          }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="h-11 flex-1 rounded-[1rem]" style={{ background: color }} />
        <div
          className="flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-black"
          style={active
            ? { borderColor: 'rgba(168,85,247,0.34)', background: '#A855F7', color: '#fff' }
            : { borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.82)', color: '#8C8FB2' }}
        >
          ✓
        </div>
      </div>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-primary">{label}</p>
    </button>
  );
}

function pickRandom<T>(values: T[]) {
  return values[Math.floor(Math.random() * values.length)];
}

export default function AvatarEditor({
  avatar,
  options,
  ownedItems,
  onChange,
  onOpenLocker,
  onOpenShop,
  isSaving = false,
}: AvatarEditorProps) {
  const [activeCategory, setActiveCategory] = useState<AvatarCategory>('hair');
  const [hairGroup, setHairGroup] = useState<HairGroup>('all');

  const categories = useMemo(() => ([
    { key: 'hair', label: 'Hair', icon: '✂', count: options.hairStyles.length },
    { key: 'eyes', label: 'Eyes', icon: '◉', count: options.eyeStyles.length },
    { key: 'mouth', label: 'Expression', icon: '◡', count: options.mouthStyles.length },
    { key: 'shirt', label: 'Outfit', icon: '◫', count: options.outfitColors.length },
    { key: 'skin', label: 'Tone', icon: '◍', count: options.skinTones.length },
  ]), [options]);

  const currentCategory = categories.find((category) => category.key === activeCategory) ?? categories[0];

  const visibleHairStyles = useMemo(() => {
    if (hairGroup === 'all') return options.hairStyles;
    return options.hairStyles.filter((option) => option.group === hairGroup);
  }, [hairGroup, options.hairStyles]);

  const totalEquipped = [
    avatar.frameItemId,
    avatar.hatItemId,
    avatar.accessoryItemId,
    avatar.outfitItemId,
    avatar.chatEffectItemId,
  ].filter(Boolean).length;

  const ownedCollections = useMemo(() => new Set(ownedItems.map((item) => item.collection)).size, [ownedItems]);

  const selectedOption = useMemo(() => {
    if (activeCategory === 'hair') return options.hairStyles.find((option) => option.id === avatar.hairStyle);
    if (activeCategory === 'eyes') return options.eyeStyles.find((option) => option.id === avatar.eyeStyle);
    if (activeCategory === 'mouth') return options.mouthStyles.find((option) => option.id === avatar.mouthStyle);
    if (activeCategory === 'shirt') return options.outfitColors.find((option) => option.id === avatar.outfitColor);
    return options.skinTones.find((option) => option.id === avatar.skinTone);
  }, [activeCategory, avatar.eyeStyle, avatar.hairStyle, avatar.mouthStyle, avatar.outfitColor, avatar.skinTone, options]);

  const handleShuffle = () => {
    onChange({
      skinTone: pickRandom(options.skinTones).id,
      hairStyle: pickRandom(options.hairStyles).id,
      hairColor: pickRandom(options.hairColors).id,
      eyeStyle: pickRandom(options.eyeStyles).id,
      mouthStyle: pickRandom(options.mouthStyles).id,
      outfitColor: pickRandom(options.outfitColors).id,
    });
  };

  const handleReset = () => {
    onChange({
      skinTone: 'warm',
      hairStyle: 'fade',
      hairColor: '#2F3142',
      eyeStyle: 'focused',
      mouthStyle: 'smile',
      outfitColor: '#A855F7',
    });
    setActiveCategory('hair');
    setHairGroup('all');
  };

  const renderCategoryPanel = () => {
    if (activeCategory === 'hair') {
      return (
        <>
          <div className="flex flex-wrap gap-2">
            {['all', 'masculine', 'feminine', 'neutral'].map((group) => (
              <SelectionFilter
                key={group}
                value={group}
                selected={hairGroup === group}
                onClick={() => setHairGroup(group as HairGroup)}
              />
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visibleHairStyles.map((option) => (
              <CreatorOptionTile
                key={option.id}
                label={option.label}
                subtitle={option.preview}
                badge={option.group}
                active={avatar.hairStyle === option.id}
                onClick={() => onChange({ hairStyle: option.id })}
              >
                <AvatarPreview avatar={applyAvatarPatch(avatar, { hairStyle: option.id })} size="tile" crop="head" />
              </CreatorOptionTile>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Hair Color</p>
              <p className="text-xs text-text-muted">Tone changes the read as much as the cut.</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {options.hairColors.map((option) => (
                <ColorChip
                  key={option.id}
                  active={avatar.hairColor === option.id}
                  label={option.label}
                  color={option.color ?? option.id}
                  onClick={() => onChange({ hairColor: option.id })}
                />
              ))}
            </div>
          </div>
        </>
      );
    }

    if (activeCategory === 'eyes') {
      return (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {options.eyeStyles.map((option) => (
            <CreatorOptionTile
              key={option.id}
              label={option.label}
              subtitle={option.preview}
              active={avatar.eyeStyle === option.id}
              onClick={() => onChange({ eyeStyle: option.id })}
            >
              <AvatarPreview avatar={applyAvatarPatch(avatar, { eyeStyle: option.id })} size="tile" crop="face" />
            </CreatorOptionTile>
          ))}
        </div>
      );
    }

    if (activeCategory === 'mouth') {
      return (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {options.mouthStyles.map((option) => (
            <CreatorOptionTile
              key={option.id}
              label={option.label}
              subtitle={option.preview}
              active={avatar.mouthStyle === option.id}
              onClick={() => onChange({ mouthStyle: option.id })}
            >
              <AvatarPreview avatar={applyAvatarPatch(avatar, { mouthStyle: option.id })} size="tile" crop="face" />
            </CreatorOptionTile>
          ))}
        </div>
      );
    }

    if (activeCategory === 'shirt') {
      return (
        <>
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {options.outfitColors.map((option) => (
              <ColorChip
                key={option.id}
                active={avatar.outfitColor === option.id}
                label={option.label}
                color={option.color ?? option.id}
                onClick={() => onChange({ outfitColor: option.id })}
              />
            ))}
          </div>

          <div className="mt-6 rounded-[1.5rem] border p-5" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Live Full-Body Read</p>
            <div className="mt-4 flex justify-center">
              <AvatarPreview avatar={avatar} size="md" crop="full" />
            </div>
          </div>
        </>
      );
    }

    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {options.skinTones.map((option) => (
          <CreatorOptionTile
            key={option.id}
            label={option.label}
            active={avatar.skinTone === option.id}
            onClick={() => onChange({ skinTone: option.id })}
          >
            <AvatarPreview avatar={applyAvatarPatch(avatar, { skinTone: option.id })} size="tile" crop="head" />
          </CreatorOptionTile>
        ))}
      </div>
    );
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[0.74fr_1.26fr]">
      <div className="space-y-4 self-start xl:sticky xl:top-24">
        <div className="dashboard-panel overflow-hidden p-0">
          <div
            className="relative overflow-hidden p-6 md:p-7"
            style={{
              background: 'radial-gradient(circle at 20% 18%, rgba(34,211,238,0.12), transparent 22%), radial-gradient(circle at 82% 10%, rgba(168,85,247,0.2), transparent 22%), linear-gradient(180deg, rgba(36,18,77,0.98), rgba(26,11,60,0.98))',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Live Studio</p>
                <h2 className="mt-2 text-[2rem] font-black leading-none text-text-primary">Your Dueler</h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-secondary">
                  Keep the hero on-screen at all times, lock the face read first, then add the cosmetics around it.
                </p>
              </div>
              <div
                className="rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={isSaving
                  ? { background: 'rgba(34,211,238,0.14)', color: '#67E8F9', border: '1px solid rgba(34,211,238,0.24)' }
                  : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB', border: '1px solid rgba(59,30,104,0.88)' }}
              >
                {isSaving ? 'Saving' : 'Live'}
              </div>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-[2rem] border px-4 py-6" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'linear-gradient(180deg, rgba(26,11,60,0.72), rgba(36,18,77,0.84))' }}>
              <div className="absolute inset-x-8 bottom-5 h-10 rounded-full blur-2xl" style={{ background: 'rgba(168,85,247,0.28)' }} />
              <div className="absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full blur-3xl" style={{ background: 'rgba(34,211,238,0.16)' }} />
              <div className="relative flex justify-center">
                <AvatarPreview avatar={avatar} size="lg" animateOnChange className="scale-[1.08]" />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                `Hair: ${avatar.hairStyle.replace('-', ' ')}`,
                `Eyes: ${avatar.eyeStyle}`,
                `Mood: ${avatar.mouthStyle.replace('-', ' ')}`,
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border px-3 py-1.5 text-xs font-semibold text-text-primary"
                  style={{ borderColor: 'rgba(59,30,104,0.82)', background: 'rgba(36,18,77,0.8)' }}
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-left">
              <div className="rounded-[1.25rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">Owned</p>
                <p className="mt-2 text-2xl font-black text-text-primary">{ownedItems.length}</p>
              </div>
              <div className="rounded-[1.25rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">Equipped</p>
                <p className="mt-2 text-2xl font-black text-text-primary">{totalEquipped}</p>
              </div>
              <div className="rounded-[1.25rem] border p-3" style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(36,18,77,0.82)' }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-muted">Sets</p>
                <p className="mt-2 text-2xl font-black text-text-primary">{ownedCollections}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleShuffle}
                className="flex-1 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary-dark hover:text-[#0A001F] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Shuffle Look
              </button>
              <button
                onClick={handleReset}
                className="flex-1 rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary transition-all active:scale-[0.98]"
                style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.88)' }}
              >
                Reset Base
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-panel p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Quick Builds</p>
              <h3 className="mt-2 text-xl font-black tracking-tight text-text-primary">Ready-made moods</h3>
            </div>
            <span className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.88)', color: '#CBD5E1' }}>
              Fast start
            </span>
          </div>
          <div className="mt-4 grid gap-2.5">
            {AVATAR_STYLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onChange(preset.patch)}
                className="rounded-[1.35rem] border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'linear-gradient(180deg, rgba(26,11,60,0.92), rgba(36,18,77,0.88))' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-black text-text-primary">{preset.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">{preset.vibe}</p>
                  </div>
                  <AvatarPreview avatar={applyAvatarPatch(avatar, preset.patch)} size="sm" crop="head" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard-panel p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Next step</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={onOpenLocker}
              className="flex-1 rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary"
              style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.88)' }}
            >
              Open Locker
            </button>
            <button
              onClick={onOpenShop}
              className="flex-1 rounded-2xl border px-4 py-3 text-sm font-semibold text-text-primary"
              style={{ borderColor: 'rgba(59,30,104,0.88)', background: 'rgba(26,11,60,0.88)' }}
            >
              Browse Shop
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-panel min-h-[42rem] p-5 md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted">Customize</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-text-primary">{currentCategory.label}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">{CATEGORY_COPY[activeCategory].body}</p>
          </div>
          <div
            className="rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ background: 'rgba(26,11,60,0.82)', borderColor: 'rgba(59,30,104,0.88)', color: '#D1D5DB' }}
          >
            {currentCategory.count} options
          </div>
        </div>

        <div className="mt-5">
          <AvatarCategoryTabs
            categories={categories}
            activeKey={activeCategory}
            onChange={(key) => setActiveCategory(key as AvatarCategory)}
          />
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
          <div
            key={activeCategory}
            className="rounded-[1.8rem] border p-4 md:p-5"
            style={{
              borderColor: 'rgba(59,30,104,0.88)',
              background: 'linear-gradient(180deg, rgba(36,18,77,0.94), rgba(26,11,60,0.96))',
              animation: 'fadeIn 180ms ease',
            }}
          >
            {renderCategoryPanel()}
          </div>

          <div className="space-y-4">
            <div className="rounded-[1.5rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(26,11,60,0.86)' }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Current Pick</p>
              <p className="mt-2 text-lg font-black tracking-tight text-text-primary">{selectedOption?.label ?? 'Custom build'}</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {selectedOption?.preview ?? CATEGORY_COPY[activeCategory].title}
              </p>
            </div>

            <div className="rounded-[1.5rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(26,11,60,0.86)' }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Studio Note</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{CATEGORY_COPY[activeCategory].tip}</p>
            </div>

            <div className="rounded-[1.5rem] border p-4" style={{ borderColor: 'rgba(59,30,104,0.84)', background: 'rgba(26,11,60,0.86)' }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted">Why this matters</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{CATEGORY_COPY[activeCategory].title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
