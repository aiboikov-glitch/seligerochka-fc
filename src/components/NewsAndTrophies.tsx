import { ExternalLink, Trophy, Award, Medal } from 'lucide-react';
import { NEWS, TROPHIES, CLUB_INFO } from '../data/clubData';

export function NewsAndTrophies() {
  const featured = NEWS[0];
  const rest = NEWS.slice(1);

  return (
    <>
      {/* Editorial News Section (Real Madrid style asymmetric grid) */}
      <section id="news" className="border-t border-white/10 bg-[#071124] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                Клубные медиа
              </div>
              <h2 className="font-display mt-1 text-4xl font-bold tracking-wide text-white uppercase sm:text-5xl">
                Новости и события
              </h2>
            </div>
            <a
              href={CLUB_INFO.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-300 transition hover:text-sky-200"
            >
              Все новости в ВК
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Featured Main Story */}
            <a
              href={featured.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#0B1933] p-6 sm:p-8 lg:col-span-7"
            >
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050C1B] via-[#050C1B]/65 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-xs font-bold uppercase">
                  <span className="rounded-full bg-sky-400 px-3 py-1 text-slate-950">
                    {featured.category}
                  </span>
                  <span className="text-slate-300">{featured.date}</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-200">
                  {featured.excerpt}
                </p>
              </div>
            </a>

            {/* Side Editorial Cards */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {rest.map((item) => (
                <a
                  key={item.id}
                  href={item.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1933]/85 p-3.5 transition hover:border-sky-400/40 hover:bg-[#0D1E3D]"
                >
                  <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-32">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase">
                      <span className="text-sky-400">{item.category}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">{item.date}</span>
                    </div>
                    <h3 className="font-display mt-1 line-clamp-2 text-base font-bold tracking-wide text-white uppercase group-hover:text-sky-300 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">{item.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trophy Cabinet (Real Madrid Honors Showcase) */}
      <section id="trophies" className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold tracking-widest text-amber-300 uppercase">
              <Trophy className="h-3.5 w-3.5" />
              Зал славы клуба
            </div>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-wide text-white uppercase sm:text-5xl">
              Достижения сезона 2026
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              За первый год существования воспитанницы ЖФК «Селигерочка» уже трижды поднимались на
              пьедестал областных и региональных турниров.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TROPHIES.map((t) => {
              const Icon = t.medal === 'cup' ? Trophy : t.medal === 'silver' ? Award : Medal;
              const badgeColors =
                t.medal === 'silver'
                  ? 'from-slate-200 to-slate-400 text-slate-950'
                  : t.medal === 'bronze'
                  ? 'from-amber-600 to-orange-400 text-white'
                  : 'from-sky-400 to-blue-600 text-white';

              return (
                <div
                  key={t.id}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0D1C38] to-[#071124] p-6 transition hover:-translate-y-1 hover:border-amber-400/40"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${badgeColors} shadow-lg`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="font-display mt-5 text-2xl font-bold tracking-wide text-amber-300 uppercase">
                    {t.place}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-white">{t.title}</h3>
                  <div className="mt-3 space-y-1 text-xs text-slate-400">
                    <div>{t.format}</div>
                    <div className="font-semibold text-sky-300">{t.ageGroup}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
