import { useEffect } from 'react';
import { X, Sparkles, Shield, Footprints } from 'lucide-react';
import type { Player } from '../data/players';
import { FifaCard } from './FifaCard';

interface PlayerModalProps {
  player: Player | null;
  displayName: string;
  onNameChange: (id: string, value: string) => void;
  onClose: () => void;
}

const STAT_META_FIELD = [
  { key: 'pac', code: 'PAC', label: 'Скорость' },
  { key: 'sho', code: 'SHO', label: 'Удар' },
  { key: 'pas', code: 'PAS', label: 'Пас' },
  { key: 'dri', code: 'DRI', label: 'Дриблинг' },
  { key: 'def', code: 'DEF', label: 'Защита' },
  { key: 'phy', code: 'PHY', label: 'Физика' },
] as const;

const STAT_META_GK = [
  { key: 'pac', code: 'DIV', label: 'Нырки' },
  { key: 'sho', code: 'HAN', label: 'Игра руками' },
  { key: 'pas', code: 'KIC', label: 'Вынос мяча' },
  { key: 'dri', code: 'REF', label: 'Рефлексы' },
  { key: 'def', code: 'SPD', label: 'Скорость' },
  { key: 'phy', code: 'POS', label: 'Выбор позиции' },
] as const;

export function PlayerModal({
  player,
  displayName,
  onNameChange,
  onClose,
}: PlayerModalProps) {
  useEffect(() => {
    if (!player) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [player, onClose]);

  if (!player) return null;

  const meta = player.line === 'GK' ? STAT_META_GK : STAT_META_FIELD;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Карточка игрока ${displayName}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#08152D] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
          aria-label="Закрыть карточку"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <FifaCard player={player} displayName={displayName} large />
          </div>

          <div className="space-y-5 md:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold tracking-wider text-sky-300 uppercase">
                <Shield className="h-3.5 w-3.5" />
                {player.positionRu} · #{player.number}
              </div>
              <h3 className="font-display mt-2 text-3xl font-bold tracking-wide text-white uppercase">
                {displayName}
              </h3>
            </div>

            {/* Inline quick name edit */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
              <label
                htmlFor="modal-player-name"
                className="block text-xs font-semibold text-slate-300"
              >
                Имя игрока на карточке (можно вписать прямо сейчас):
              </label>
              <input
                id="modal-player-name"
                type="text"
                value={displayName}
                onChange={(e) => onNameChange(player.id, e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-3.5 py-2 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                placeholder="Например: А. Смирнова"
              />
            </div>

            {/* 6 Stats Bars */}
            <div className="space-y-2.5">
              {meta.map(({ key, code, label }) => {
                const val = player.stats[key];
                const barColor =
                  val >= 85
                    ? 'bg-emerald-400'
                    : val >= 78
                    ? 'bg-sky-400'
                    : 'bg-amber-400';

                return (
                  <div key={key}>
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-300">
                        <span className="font-display mr-1.5 text-sky-300">{code}</span>
                        {label}
                      </span>
                      <span className="font-display text-sm font-bold text-white">{val}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all duration-500`}
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PlayStyles & Foot */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                <Footprints className="h-3.5 w-3.5 text-sky-400" />
                Рабочая нога: {player.foot}
              </span>
              {player.playstyles.map((ps) => (
                <span
                  key={ps}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200"
                >
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  {ps}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
