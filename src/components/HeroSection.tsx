import { ArrowRight, Trophy, MapPin, Users, Calendar } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Background Stadium / Team Photo */}
      <div className="absolute inset-0 -z-10">
        <img
          src="./images/team-banner.jpg"
          alt="Команда ЖФК Селигерочка с клубным флагом"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050C1B] via-[#050C1B]/88 to-[#050C1B]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050C1B] via-transparent to-[#050C1B]/60" />
      </div>

      {/* Subtle Sky Blue Wave Glow */}
      <div className="pointer-events-none absolute -top-24 right-0 -z-10 h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Editorial Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-1.5 text-xs font-bold tracking-widest text-sky-300 uppercase">
              <MapPin className="h-3.5 w-3.5" />
              {CLUB_INFO.city} · Женский футбол
            </div>

            <h1 className="font-display mt-5 text-5xl leading-[0.98] font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl">
              ЖФК <span className="text-sky-400">«Селигерочка»</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Футбольный клуб для девочек на берегу Селигера. Здесь каждая получает удовольствие от
              игры, учится работать в команде, развивает ловкость, координацию и победный характер.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#squad"
                className="inline-flex items-center gap-2.5 rounded-full bg-sky-400 px-7 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-xl shadow-sky-400/25 transition hover:bg-sky-300"
              >
                Карточки игроков FC 26
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#join"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold tracking-wide text-white uppercase backdrop-blur-sm transition hover:border-sky-400/50 hover:bg-white/10"
              >
                Записаться в команду
              </a>
            </div>

            {/* Key Club Metrics Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">2026</div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">Год основания</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-amber-300 sm:text-3xl">3 медали</div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">За первый сезон</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-sky-400 sm:text-3xl">
                  {CLUB_INFO.subscribers}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">Болельщиков в ВК</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">3 возраста</div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">2011–2017 г.р.</div>
              </div>
            </div>
          </div>

          {/* Right Matchday Spotlight Card (Man City / Real Madrid style) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#08152E]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                  <Trophy className="h-3.5 w-3.5" />
                  Последний матч
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  21 дек 2026
                </span>
              </div>

              <div className="mt-5 text-center text-xs font-semibold tracking-wider text-sky-300 uppercase">
                Кубок Верхневолжья по футзалу · г. Тверь
              </div>

              <div className="mt-5 grid grid-cols-3 items-center gap-2 text-center">
                <div className="flex flex-col items-center">
                  <div className="h-14 w-14 overflow-hidden rounded-full ring-2 ring-sky-400/70">
                    <img
                      src="./images/club-logo.jpg"
                      alt="ЖФК Селигерочка"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2 text-xs font-bold text-white sm:text-sm">Селигерочка</div>
                </div>

                <div>
                  <div className="font-display text-5xl font-bold tracking-wider text-white">
                    3 : 0
                  </div>
                  <div className="mt-1 text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
                    Победа
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 font-display text-lg font-bold text-slate-300">
                    СШ2
                  </div>
                  <div className="mt-2 text-xs font-bold text-slate-300 sm:text-sm">СШОР 2</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <Users className="h-3.5 w-3.5 text-sky-400" />
                    Девочки 2011–2012 г.р.
                  </span>
                  <a
                    href="#matches"
                    className="font-bold text-sky-300 transition hover:text-sky-200"
                  >
                    Все матчи →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
