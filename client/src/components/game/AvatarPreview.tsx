import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { AvatarConfig } from '../../api/endpoints';
import { SKIN_TONE_MAP, resolveCollectionColor } from '../../game/avatarCatalog';
import AvatarHair from './AvatarHair';

interface AvatarPreviewProps {
  avatar: AvatarConfig;
  size?: 'sm' | 'tile' | 'md' | 'lg';
  crop?: 'full' | 'head' | 'face';
  animateOnChange?: boolean;
  className?: string;
}

const SIZE_CLASS = {
  sm: 'avatar-preview-sm',
  tile: 'avatar-preview-tile',
  md: 'avatar-preview-md',
  lg: 'avatar-preview-lg',
} as const;

const CROP_CLASS = {
  full: 'avatar-preview-crop-full',
  head: 'avatar-preview-crop-head',
  face: 'avatar-preview-crop-face',
} as const;

export default function AvatarPreview({
  avatar,
  size = 'md',
  crop = 'full',
  animateOnChange = false,
  className = '',
}: AvatarPreviewProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const hasMountedRef = useRef(false);

  const skinColor = SKIN_TONE_MAP[avatar.skinTone];
  const frameColor = resolveCollectionColor(avatar.frameItemId, 'rgba(91,92,240,0.24)');
  const hatColor = resolveCollectionColor(avatar.hatItemId, avatar.hairColor);
  const accessoryColor = resolveCollectionColor(avatar.accessoryItemId, '#94A3B8');
  const outfitAccent = resolveCollectionColor(avatar.outfitItemId, avatar.outfitColor);
  const effectColor = resolveCollectionColor(avatar.chatEffectItemId, 'rgba(91,92,240,0.28)');

  const signature = useMemo(() => JSON.stringify(avatar), [avatar]);

  useEffect(() => {
    if (!animateOnChange) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    setIsRefreshing(true);
    const timer = window.setTimeout(() => setIsRefreshing(false), 220);
    return () => window.clearTimeout(timer);
  }, [animateOnChange, signature]);

  return (
    <div
      className={[
        'avatar-preview',
        SIZE_CLASS[size],
        CROP_CLASS[crop],
        isRefreshing ? 'avatar-preview-refresh' : '',
        className,
      ].filter(Boolean).join(' ')}
      style={{ ['--avatar-frame' as string]: frameColor, ['--avatar-effect' as string]: effectColor } as CSSProperties}
    >
      <div className="avatar-preview__fx" />
      <div className="avatar-preview__ring" />
      <div className="avatar-preview__body">
        {avatar.hatItemId && (
          <div
            className={`avatar-preview__hat avatar-preview__hat-${avatar.hatItemId.includes('visor') ? 'visor' : avatar.hatItemId.includes('crown') ? 'crown' : 'cap'}`}
            style={{ background: hatColor }}
          />
        )}

        <div className="avatar-preview__head" style={{ background: skinColor }}>
          <AvatarHair style={avatar.hairStyle} color={avatar.hairColor} layer="back" />
          <AvatarHair style={avatar.hairStyle} color={avatar.hairColor} layer="front" />
          {avatar.accessoryItemId && (
            <div className={`avatar-preview__accessory avatar-preview__accessory-${avatar.accessoryItemId.includes('lens') ? 'monocle' : 'glasses'}`} style={{ color: accessoryColor }} />
          )}
          <div className={`avatar-preview__brows avatar-preview__brows-${avatar.eyeStyle}`}>
            <span />
            <span />
          </div>
          <div className={`avatar-preview__eyes avatar-preview__eyes-${avatar.eyeStyle}`}>
            <span />
            <span />
          </div>
          <div className={`avatar-preview__mouth avatar-preview__mouth-${avatar.mouthStyle}`} />
        </div>

        <div className="avatar-preview__torso" style={{ background: avatar.outfitColor }}>
          {avatar.outfitItemId && <div className="avatar-preview__torso-accent" style={{ background: outfitAccent }} />}
        </div>
      </div>
    </div>
  );
}
