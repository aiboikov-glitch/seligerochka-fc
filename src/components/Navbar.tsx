import { useState } from 'react';
import { Menu, X, ExternalLink, Sparkles } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

const NAV_LINKS = [
  { href: '#matches', label: 'Матчи' },
  { href: '#squad', label: 'Состав FC 26' },
  { href: '#news', label: 'Новости' },
  { href: '#trophies', label: 'Достижения' },
  { href: '#about', label: 'О клубе' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050C1B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-sky-400/70 transition-transform duration-200 group-hover:scale-105">
            <img
              src="./images/club-logo.jpg"
              alt="Эмблема ЖФК Селигерочка"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">
              ЖФК «Селигерочка»
            </div>
            <div className="text-[11px] font-medium tracking-widest text-sky-300/90 uppercase">
              г. Осташков · Сезон 2026
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold tracking-wide text-slate-300 transition-colors hover:text-sky-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CLUB_INFO.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            ВК Клуба
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="#join"
            className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2 text-xs font-bold tracking-wide text-slate-950 uppercase shadow-lg shadow-sky-400/20 transition hover:bg-sky-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Записаться
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#071226] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Мобильное меню">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-200 transition hover:bg-white/5 hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href="#join"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-3 text-sm font-bold text-slate-950 uppercase"
              >
                Записаться на тренировку
              </a>
              <a
                href={CLUB_INFO.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200"
              >
                Группа ВКонтакте
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
