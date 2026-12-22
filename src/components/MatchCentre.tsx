import { Calendar, MapPin } from 'lucide-react';
import { MATCHES } from '../data/clubData';

export function MatchCentre() {
  return (
    <section id="matches" className="border-y border-white/10 bg-[#071124] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-bold tracking-widest text-sky-400 uppercase">
              Матч-центр · Сезон 2026
            </div>
            <h2 className="font-display mt-1 text-3xl font-bold tracking-wide text-white uppercase sm:text-4xl">
              Результаты и календарь
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Турнир «Кубок Верхневолжья по футзалу» · г. Тверь
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {MATCHES.map((m) => {
            const isWin = m.result === 'win';
            const isUpcoming = m.status === 'upcoming';

            return (
              <article
                key={m.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1933]/90 p-5 transition hover:border-sky-400/40 hover:bg-[#0D1E3D]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                        isUpcoming
                          ? 'bg-sky-400/15 text-sky-300'
                          : isWin
                          ? 'bg-emerald-400/15 text-emerald-300'
                          : 'bg-slate-500/20 text-slate-300'
                      }`}
                    >
                      {isUpcoming ? 'Скоро' : isWin ? 'Победа' : 'Завершён'}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">{m.venue}</span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm font-bold text-white">
                      <span className="truncate">{m.homeTeam}</span>
                      <span className="font-display shrink-0 text-lg text-sky-300">
                        {isUpcoming ? '—' : m.homeScore}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-300">
                      <span className="truncate">{m.awayTeam}</span>
                      <span className="font-display shrink-0 text-lg text-slate-300">
                        {isUpcoming ? '—' : m.awayScore}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 text-sky-400" />
                    {m.date}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-slate-300">
                    <MapPin className="h-3 w-3 text-slate-500" />
                    {m.category}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
