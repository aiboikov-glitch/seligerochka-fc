import type { Player } from '../data/players';

interface FifaCardProps {
  player: Player;
  displayName: string;
  editMode?: boolean;
  onNameChange?: (id: string, value: string) => void;
  onSelect?: (player: Player) => void;
  large?: boolean;
}

const STAT_LABELS_FIELD = [
  { key: 'pac', label: 'PAC' },
  { key: 'sho', label: 'SHO' },
  { key: 'pas', label: 'PAS' },
  { key: 'dri', label: 'DRI' },
  { key: 'def', label: 'DEF' },
  { key: 'phy', label: 'PHY' },
] as const;

const STAT_LABELS_GK = [
  { key: 'pac', label: 'DIV' },
  { key: 'sho', label: 'HAN' },
  { key: 'pas', label: 'KIC' },
  { key: 'dri', label: 'REF' },
  { key: 'def', label: 'SPD' },
  { key: 'phy', label: 'POS' },
] as const;

function RussiaFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 rounded-[2px] shadow-sm ring-1 ring-black/20"
      aria-label="Россия"
    >
      <rect width="24" height="5.33" y="0" fill="#FFFFFF" />
      <rect width="24" height="5.33" y="5.33" fill="#0039A6" />
      <rect width="24" height="5.34" y="10.66" fill="#D52B1E" />
    </svg>
  );
}

export function FifaCard({
  player,
  displayName,
  editMode = false,
  onNameChange,
  onSelect,
  large = false,
}: FifaCardProps) {
  const isGold = player.tier === 'gold';
  const isGK = player.line === 'GK';
  const labels = isGK ? STAT_LABELS_GK : STAT_LABELS_FIELD;

  const tierClass =
    player.tier === 'gold'
      ? 'fc26-gold'
      : player.tier === 'totw'
      ? 'fc26-totw'
      : 'fc26-hero';

  const accentBorder = isGold
    ? 'border-[#7c580f]/35'
    : player.tier === 'totw'
    ? 'border-amber-400/45'
    : 'border-sky-300/45';

  const statValueColor = isGold
    ? 'text-[#211703]'
    : player.tier === 'totw'
    ? 'text-amber-300'
    : 'text-sky-200';

  const statLabelColor = isGold
    ? 'text-[#4c370c]/90'
    : 'text-slate-300/85';

  const ratingColor = isGold
    ? 'text-[#1c1303]'
    : player.tier === 'totw'
    ? 'text-amber-300'
    : 'text-white';

  return (
    <div className={`fc26-card-wrap select-none ${large ? 'mx-auto w-full max-w-[290px]' : 'w-full'}`}>
      <div
        role={onSelect && !editMode ? 'button' : undefined}
        tabIndex={onSelect && !editMode ? 0 : undefined}
        onClick={() => {
          if (onSelect && !editMode) onSelect(player);
        }}
        onKeyDown={(e) => {
          if (onSelect && !editMode && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onSelect(player);
          }
        }}
        className={`fc26-card ${tierClass} overflow-hidden shadow-2xl ${
          onSelect && !editMode ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-400' : ''
        }`}
      >
        {/* Inner decorative border line */}
        <div
          className={`pointer-events-none absolute inset-[6px] z-10 border ${accentBorder}`}
          style={{
            clipPath:
              'polygon(14% 0%, 86% 0%, 100% 7%, 100% 80%, 84% 91%, 50% 100%, 16% 91%, 0% 80%, 0% 7%)',
          }}
        />

        {/* Subtle FC 26 geometric background lines */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
          <svg viewBox="0 0 300 435" className="h-full w-full" preserveAspectRatio="none">
            <path
              d="M0 120 L150 40 L300 120 M0 250 L150 175 L300 250 M150 0 L150 435"
              stroke={isGold ? '#7a5409' : '#38bdf8'}
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>

        {/* Hover Holographic Sheen */}
        <div className="fc26-shimmer" />

        {/* Top Badge (FC 26 + Jersey Number) */}
        <div className="relative z-20 flex items-center justify-between px-6 pt-3">
          <span
            className={`text-[9px] font-extrabold tracking-[0.2em] uppercase ${
              isGold ? 'text-[#5b3f08]/80' : 'text-sky-300/80'
            }`}
          >
            FC 26
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold tracking-wider ${
              isGold
                ? 'bg-[#2b1d04]/15 text-[#2b1d04]'
                : 'bg-white/10 text-sky-200 ring-1 ring-white/15'
            }`}
          >
            #{player.number}
          </span>
        </div>

        {/* Upper Area: Left Rating/Pos/Flag/Crest + Right Player Portrait */}
        <div className="relative z-20 grid grid-cols-12 items-start px-4 pt-1">
          {/* Top-Left Identity Stack */}
          <div className="col-span-4 flex flex-col items-center pt-1 text-center">
            <span
              className={`font-display text-[42px] leading-none font-bold tracking-tight ${ratingColor}`}
            >
              {player.rating}
            </span>
            <span
              className={`font-display mt-0.5 text-sm font-bold tracking-wider uppercase ${ratingColor}`}
            >
              {player.position}
            </span>

            <div className={`my-1.5 h-[1px] w-7 ${isGold ? 'bg-[#5c3e08]/35' : 'bg-white/25'}`} />

            <RussiaFlag />

            <div className="mt-2 h-8 w-8 overflow-hidden rounded-full bg-white shadow-md ring-1 ring-black/25">
              <img
                src="./images/club-logo.jpg"
                alt="ЖФК Селигерочка"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Center-Right Player Portrait */}
          <div className="col-span-8 -ml-1 pt-0.5 flex justify-center">
            <div
              className={`relative h-[164px] w-[146px] overflow-hidden rounded-t-2xl sm:h-[172px] sm:w-[154px] ${
                isGold ? 'ring-1 ring-[#6b4b09]/25' : 'ring-1 ring-white/15'
              }`}
            >
              <img
                src={player.photo}
                alt={`Игрок ЖФК Селигерочка #${player.number}`}
                loading="lazy"
                className="fc26-portrait-mask h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Name Banner */}
        <div className="relative z-20 -mt-3 px-4 text-center">
          <div
            className={`mx-auto mb-1 h-[1.5px] w-4/5 ${
              isGold
                ? 'bg-gradient-to-r from-transparent via-[#5a3d08]/60 to-transparent'
                : 'bg-gradient-to-r from-transparent via-sky-300/60 to-transparent'
            }`}
          />

          {editMode && onNameChange ? (
            <input
              type="text"
              value={displayName}
              onChange={(e) => onNameChange(player.id, e.target.value)}
              onClick={(e) => e.stopPropagation()}
              placeholder={`Имя игрока #${player.number}`}
              aria-label={`Имя игрока #${player.number}`}
              className={`font-display w-full rounded-md px-2 py-0.5 text-center text-base font-bold tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                isGold
                  ? 'bg-white/85 text-slate-950'
                  : 'bg-slate-950/80 text-white ring-1 ring-sky-400/60'
              }`}
            />
          ) : (
            <div
              className={`font-display truncate text-lg font-bold tracking-[0.06em] uppercase ${
                isGold ? 'text-[#1c1303]' : 'text-white'
              }`}
              title={displayName}
            >
              {displayName}
            </div>
          )}

          <div
            className={`mx-auto mt-1 h-[1px] w-3/4 ${
              isGold
                ? 'bg-gradient-to-r from-transparent via-[#5a3d08]/45 to-transparent'
                : 'bg-gradient-to-r from-transparent via-white/30 to-transparent'
            }`}
          />
        </div>

        {/* 6-Stat Authentic FC 26 Grid */}
        <div className="relative z-20 mx-auto mt-2.5 grid max-w-[82%] grid-cols-2 gap-x-4 px-2 pb-5">
          {/* Vertical Divider */}
          <div
            className={`pointer-events-none absolute top-1 bottom-6 left-1/2 w-[1px] -translate-x-1/2 ${
              isGold ? 'bg-[#5a3d08]/30' : 'bg-white/20'
            }`}
          />

          {/* Left Column: PAC, SHO, PAS */}
          <div className="space-y-0.5 pr-1">
            {labels.slice(0, 3).map(({ key, label }) => (
              <div key={key} className="flex items-baseline justify-center gap-2">
                <span className={`font-display w-6 text-right text-[15px] font-bold leading-tight ${statValueColor}`}>
                  {player.stats[key]}
                </span>
                <span className={`w-7 text-[11px] font-bold tracking-wider uppercase ${statLabelColor}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Right Column: DRI, DEF, PHY */}
          <div className="space-y-0.5 pl-1">
            {labels.slice(3, 6).map(({ key, label }) => (
              <div key={key} className="flex items-baseline justify-center gap-2">
                <span className={`font-display w-6 text-right text-[15px] font-bold leading-tight ${statValueColor}`}>
                  {player.stats[key]}
                </span>
                <span className={`w-7 text-[11px] font-bold tracking-wider uppercase ${statLabelColor}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
