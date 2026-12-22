import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MapPin, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export function AboutAndJoin() {
  const [parentName, setParentName] = useState('');
  const [playerAge, setPlayerAge] = useState('2012–2013 г.р.');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !contact.trim()) {
      setError('Пожалуйста, укажите имя и телефон или ссылку на ВК для связи.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* About & Join Section */}
      <section id="about" className="border-t border-white/10 bg-[#071124] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left: Club Identity & Philosophy */}
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                О клубе
              </div>
              <h2 className="font-display mt-2 text-4xl font-bold tracking-wide text-white uppercase sm:text-5xl">
                Футбол для девочек в Осташкове
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                ЖФК «Селигерочка» основан 14 января 2026 года на базе {CLUB_INFO.base}. Под
                руководством тренера{' '}
                <strong className="text-white">Максима Викторовича Бойкова</strong> девочки учатся
                технике владения мячом, игровому мышлению и настоящей командной поддержке.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0B1933] p-4">
                  <Heart className="h-5 w-5 text-sky-400" />
                  <h3 className="mt-2 text-sm font-bold text-white">Дружная атмосфера</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Каждая тренировка — в радость. Вместе празднуем победы, дни рождения и ездим на
                    выездные турниры.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0B1933] p-4">
                  <ShieldCheck className="h-5 w-5 text-amber-300" />
                  <h3 className="mt-2 text-sm font-bold text-white">Реальная практика</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Регулярные матчи в Осташкове и Твери: футзал, форматы 5×5, 6×6 и 7×7.
                  </p>
                </div>
              </div>

              <div className="mt-7 overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="./images/match-1.jpg"
                  alt="Матч ЖФК Селигерочка на Кубке Верхневолжья"
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>

            {/* Right: Join Form */}
            <div id="join" className="lg:col-span-6">
              <div className="rounded-3xl border border-sky-400/25 bg-gradient-to-b from-[#0C1D3D] to-[#08142A] p-6 shadow-2xl sm:p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-400/15 px-3.5 py-1 text-xs font-bold tracking-wider text-sky-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Набор открыт
                </div>
                <h3 className="font-display mt-3 text-3xl font-bold tracking-wide text-white uppercase">
                  Запись на пробную тренировку
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Оставьте заявку — мы свяжемся с вами, расскажем о расписании и пригласим на
                  ближайшую тренировку в Осташкове.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                    <h4 className="font-display mt-3 text-2xl font-bold text-white uppercase">
                      Заявка принята!
                    </h4>
                    <p className="mt-2 text-sm text-slate-200">
                      Спасибо, {parentName}! Для самого быстрого ответа также можно написать прямо в
                      сообщения нашей группы ВКонтакте.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={CLUB_INFO.vkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-xs font-bold text-slate-950 uppercase"
                      >
                        Написать в ВК клуба
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setParentName('');
                          setContact('');
                        }}
                        className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5"
                      >
                        Отправить ещё
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label htmlFor="parent-name" className="block text-xs font-bold text-slate-200 uppercase">
                        Ваше имя (родитель или игрок)
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        autoComplete="name"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="Например, Елена"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="player-age" className="block text-xs font-bold text-slate-200 uppercase">
                        Возрастная группа
                      </label>
                      <select
                        id="player-age"
                        value={playerAge}
                        onChange={(e) => setPlayerAge(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-4 py-3 text-sm text-white focus:border-sky-400 focus:outline-none"
                      >
                        <option value="2015–2017 г.р.">Младшая группа (2015–2017 г.р.)</option>
                        <option value="2013–2014 г.р.">Средняя группа (2013–2014 г.р.)</option>
                        <option value="2011–2012 г.р.">Старшая группа (2011–2012 г.р.)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-info" className="block text-xs font-bold text-slate-200 uppercase">
                        Телефон или ссылка ВКонтакте
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        autoComplete="tel"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+7 (999) 000-00-00 или vk.ru/..."
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050C1B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-semibold text-rose-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full bg-sky-400 px-6 py-3.5 text-sm font-extrabold tracking-wide text-slate-950 uppercase shadow-lg shadow-sky-400/25 transition hover:bg-sky-300"
                    >
                      Отправить заявку
                    </button>

                    <div className="pt-2 text-center text-xs text-slate-400">
                      Или напишите напрямую в официальное сообщество:{' '}
                      <a
                        href={CLUB_INFO.vkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-sky-300 underline hover:text-sky-200"
                      >
                        vk.ru/seligerochka
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#040914] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-sky-400/60">
                <img
                  src="./images/club-logo.jpg"
                  alt="ЖФК Селигерочка"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-xl font-bold tracking-wider text-white uppercase">
                  {CLUB_INFO.name}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {CLUB_INFO.city} · {CLUB_INFO.base}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
              <a
                href={CLUB_INFO.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
              >
                ВКонтакте ЖФК «Селигерочка»
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={CLUB_INFO.partnerVkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
              >
                Партнёр: {CLUB_INFO.partnerName}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-500">
            © 2026 {CLUB_INFO.name}, г. Осташков. Все права защищены.
          </div>
        </div>
      </footer>
    </>
  );
}
