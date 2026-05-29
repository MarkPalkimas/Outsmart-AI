import type { AvatarConfig } from '../../api/endpoints';
import AICharacter from './AICharacter';
import AvatarPreview from './AvatarPreview';

interface DuelSceneProps {
  playerName: string;
  avatar: AvatarConfig;
  aiName: string;
  aiMood?: 'playful' | 'focused' | 'boss';
  isBoss?: boolean;
  isThinking?: boolean;
  turnCount: number;
  maxTurns: number;
  streak?: number;
}

export default function DuelScene({
  playerName,
  avatar,
  aiName,
  aiMood = 'focused',
  isBoss = false,
  isThinking = false,
  turnCount,
  maxTurns,
  streak = 0,
}: DuelSceneProps) {
  const turnsLeft = Math.max(0, maxTurns - turnCount);
  const progressPct = Math.min(100, (turnCount / maxTurns) * 100);

  return (
    <div className={`duel-scene ${isBoss ? 'duel-scene-boss' : ''}`}>
      <div className="duel-scene__glow duel-scene__glow-left" />
      <div className="duel-scene__glow duel-scene__glow-right" />

      <div className="duel-scene__hud">
        <div className="duel-scene__stat">
          <span className="duel-scene__stat-label">Turns left</span>
          <strong>{turnsLeft}</strong>
        </div>
        <div className="duel-scene__meter">
          <div className="duel-scene__meter-track">
            <div className="duel-scene__meter-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span>{turnCount} / {maxTurns} sent</span>
        </div>
        <div className="duel-scene__stat">
          <span className="duel-scene__stat-label">Momentum</span>
          <strong>{streak} streak</strong>
        </div>
      </div>

      <div className="duel-scene__arena">
        <div className="duel-scene__side">
          <div className="duel-scene__portrait">
            <AvatarPreview avatar={avatar} size="lg" />
          </div>
          <div className="duel-scene__label">
            <p className="duel-scene__name">{playerName}</p>
            <p className="duel-scene__sub">Player side</p>
          </div>
        </div>

        <div className="duel-scene__center">
          <div className="duel-scene__vs">VS</div>
          <p className="duel-scene__center-copy">{isBoss ? 'Boss duel live' : 'Prompt battle live'}</p>
        </div>

        <div className="duel-scene__side duel-scene__side-ai">
          <div className="duel-scene__portrait">
            <AICharacter name={aiName} mood={isBoss ? 'boss' : aiMood} size="lg" isThinking={isThinking} />
          </div>
          <div className="duel-scene__label duel-scene__label-ai">
            <p className="duel-scene__name">{aiName}</p>
            <p className="duel-scene__sub">{isBoss ? 'Showdown target' : isThinking ? 'Reading...' : 'AI opponent'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
