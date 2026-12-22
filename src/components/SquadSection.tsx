import { useEffect, useMemo, useState } from 'react';
import { Pencil, Check, RotateCcw, Copy, Sparkles } from 'lucide-react';
import { INITIAL_PLAYERS, type LineGroup, type Player } from '../data/players';
import { FifaCard } from './FifaCard';
import { PlayerModal } from './PlayerModal';

const STORAGE_KEY = 'seligerochka_player_names_v1';

const LINE_TABS: { id: 'ALL' | LineGroup; label: string }[] = [
  { id: 'ALL', label: 'Весь состав' },
  { id: 'GK', label: 'Вратарь' },
  { id: 'DEF', label: 'Защита' },
  { id: 'MID', label: 'Полузащита' },
  { id: 'FWD', label: 'Нападение' },
];

export function SquadSection() {
  const [activeLine, setActiveLine] = useState<'ALL' | LineGroup>('ALL');
  const [sortBy, setSortBy] = useState<'rating' | 'number'>('rating');
  const [editMode, setEditMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const [customNames, setCustomNames] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customNames));
    } catch {
      // ignore storage errors
    }
  }, [customNames]);

  const getPlayerName = (player: Player) =>
    customNames[player.id]?.trim() ? customNames[player.id] : player.defaultName;

  const handleNameChange = (id: string, value: string) => {
    setCustomNames((prev) => ({ ...prev, [id]: value }));
  };

  const handleResetNames = () => {
    setCustomNames({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopyRoster = async () => {
    const text = INITIAL_PLAYERS.map(
      (p) => `#${p.number} (${p.position}) — ${getPlayerName(p)}`
    ).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const filteredPlayers = useMemo(() => {
    const list =
      activeLine === 'ALL'
        ? INITIAL_PLAYERS
        : INITIAL_PLAYERS.filter((p) => p.line === activeLine);

    return [...list].sort((a, b) =>
      sortBy === 'rating' ? b.rating - a.rating : a.number - b.number
    );
  }, [activeLine, sortBy]);

  return (
    <section id="squad" className="relative py-20 sm:py-24">
      {/* Ambient stadium spotlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-sky-500/10 via-sky-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              EA Sports FC 26 · Ultimate Squad
            </div>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-wide text-white uppercase sm:text-5xl">
              Состав команды · Карточки FIFA 26
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Реальные фотографии наших футболисток из группы ВКонтакте в фирменных карточках
              образца FIFA 2026. Нажмите на любую карточку, чтобы открыть статистику, или включите
              режим редактирования, чтобы вписать имена игроков.
            </p>
          </div>

          {/* Quick Name Manager Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEditMode((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold tracking-wide uppercase transition ${
                editMode
                  ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/20'
                  : 'border border-sky-400/40 bg-sky-400/10 text-sky-200 hover:bg-sky-400/20'
              }`}
            >
              {editMode ? <Check className="h-4 w-4" /> : <Pencil className="h-3.5 w-3.5" />}
              {editMode ? 'Готово' : 'Вписать имена'}
            </button>

            {Object.keys(customNames).length > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleCopyRoster}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? 'Скопировано!' : 'Копировать список'}
                </button>
                <button
                  type="button"
                  onClick={handleResetNames}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200"
                  title="Сбросить имена"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Сбросить
                </button>
              </>
            )}
          </div>
        </div>

        {/* Filters & Sorting Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-white/10 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Фильтр по амплуа">
            {LINE_TABS.map((tab) => {
              const count =
                tab.id === 'ALL'
                  ? INITIAL_PLAYERS.length
                  : INITIAL_PLAYERS.filter((p) => p.line === tab.id).length;
              const isActive = activeLine === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLine(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide uppercase transition ${
                    isActive
                      ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/20'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-1.5 ${isActive ? 'text-slate-900/75' : 'text-slate-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="font-medium text-slate-400">Сортировка:</span>
            <button
              type="button"
              onClick={() => setSortBy('rating')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                sortBy === 'rating'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              По рейтингу
            </button>
            <button
              type="button"
              onClick={() => setSortBy('number')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                sortBy === 'number'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              По номеру
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPlayers.map((player) => (
            <div key={player.id} className="w-full max-w-[290px]">
              <FifaCard
                player={player}
                displayName={getPlayerName(player)}
                editMode={editMode}
                onNameChange={handleNameChange}
                onSelect={setSelectedPlayer}
              />
            </div>
          ))}
        </div>

        <PlayerModal
          player={selectedPlayer}
          displayName={selectedPlayer ? getPlayerName(selectedPlayer) : ''}
          onNameChange={handleNameChange}
          onClose={() => setSelectedPlayer(null)}
        />
      </div>
    </section>
  );
}
