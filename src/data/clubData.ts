export interface MatchItem {
  id: string;
  tournament: string;
  date: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  status: 'finished' | 'upcoming';
  result?: 'win' | 'loss' | 'draw';
  category: string;
  venue: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  vkUrl: string;
}

export interface TrophyItem {
  id: string;
  medal: 'silver' | 'bronze' | 'cup';
  place: string;
  title: string;
  format: string;
  ageGroup: string;
  year: string;
}

export const CLUB_INFO = {
  name: 'ЖФК «Селигерочка»',
  shortName: 'Селигерочка',
  city: 'г. Осташков, Тверская область',
  base: 'МБОУ ДО «Дом детского творчества»',
  founded: '14 января 2026',
  coach: 'Максим Викторович Бойков',
  vkUrl: 'https://vk.ru/seligerochka',
  partnerVkUrl: 'https://vk.ru/footballost',
  partnerName: 'Осташковский Футбол',
  subscribers: '370+',
};

export const MATCHES: MatchItem[] = [
  {
    id: 'm1',
    tournament: 'Кубок Верхневолжья по футзалу',
    date: '21 декабря 2026',
    homeTeam: 'ЖФК Селигерочка',
    awayTeam: 'СШОР 2',
    homeScore: 3,
    awayScore: 0,
    status: 'finished',
    result: 'win',
    category: 'Девочки 2011–2012 г.р.',
    venue: 'г. Тверь',
  },
  {
    id: 'm2',
    tournament: 'Кубок Верхневолжья по футзалу',
    date: '21 декабря 2026',
    homeTeam: 'ЖФК Селигерочка',
    awayTeam: 'Максатиха',
    homeScore: 2,
    awayScore: 1,
    status: 'finished',
    result: 'win',
    category: 'Девочки 2011–2012 г.р.',
    venue: 'г. Тверь',
  },
  {
    id: 'm3',
    tournament: 'Кубок Верхневолжья по футзалу',
    date: '21 декабря 2026',
    homeTeam: 'ЖФК Селигерочка',
    awayTeam: 'Завидово',
    homeScore: 0,
    awayScore: 1,
    status: 'finished',
    result: 'loss',
    category: 'Девочки 2011–2012 г.р.',
    venue: 'г. Тверь',
  },
  {
    id: 'm4',
    tournament: 'Кубок Верхневолжья по футзалу',
    date: '22 декабря 2026 · 10:00',
    homeTeam: 'ЖФК Селигерочка',
    awayTeam: 'Сборные Тверской обл.',
    status: 'upcoming',
    category: 'Девочки 2013–2014 г.р.',
    venue: 'г. Тверь',
  },
  {
    id: 'm5',
    tournament: 'Кубок Верхневолжья по футзалу',
    date: '23 декабря 2026 · 10:00',
    homeTeam: 'ЖФК Селигерочка',
    awayTeam: 'Сборные Тверской обл.',
    status: 'upcoming',
    category: 'Девочки 2015–2016 г.р.',
    venue: 'г. Тверь',
  },
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    date: '21 декабря 2026',
    category: 'Турнир',
    title: 'Две уверенные победы и 5-е место на «Кубке Верхневолжья» в Твери',
    excerpt:
      'Команда девочек 2011–2012 г.р. обыграла «Максатиху» (2:1) и разгромила «СШОР 2» со счётом 3:0, показав яркий атакующий футзал и настоящий командный характер.',
    image: './images/team-banner.jpg',
    featured: true,
    vkUrl: 'https://vk.ru/wall-235329369_183',
  },
  {
    id: 'n2',
    date: '20 декабря 2026',
    category: 'Анонс',
    title: 'Три игровых дня в Твери: расписание «Кубка Верхневолжья»',
    excerpt:
      'В борьбу вступают сразу три возрастные категории клуба — от самых юных футболисток 2015–2016 г.р. до старшего состава.',
    image: './images/poster-cup.jpg',
    vkUrl: 'https://vk.ru/wall-235329369_175',
  },
  {
    id: 'n3',
    date: '15 декабря 2026',
    category: 'Команда',
    title: 'Новая игровая форма в цветах Селигера — голубая волна и тёмно-синий стиль',
    excerpt:
      'Клуб представил фирменные комплекты с эмблемой ЖФК «Селигерочка» и волнами озера Селигер для всех воспитанниц.',
    image: './images/full-lineup.jpg',
    vkUrl: 'https://vk.ru/seligerochka',
  },
  {
    id: 'n4',
    date: '21 декабря 2026',
    category: 'Болельщики',
    title: 'Мощная поддержка трибун на выездных матчах в Твери',
    excerpt:
      'Родители и болельщики из Осташкова развернули клубный баннер и поддерживали девчонок на каждой минуте турнира.',
    image: './images/fans.jpg',
    vkUrl: 'https://vk.ru/wall-235329369_183',
  },
];

export const TROPHIES: TrophyItem[] = [
  {
    id: 't1',
    medal: 'silver',
    place: '2 место',
    title: 'Первенство Тверской области по футболу',
    format: 'Формат 5×5',
    ageGroup: 'Девочки 2016–2017 г.р.',
    year: '2026',
  },
  {
    id: 't2',
    medal: 'bronze',
    place: '3 место',
    title: 'Летний кубок Селигера',
    format: 'Формат 7×7',
    ageGroup: 'Девочки 2012–2013 г.р.',
    year: '2026',
  },
  {
    id: 't3',
    medal: 'bronze',
    place: '3 место',
    title: 'Фестиваль «Футбол Нашего Двора» (г. Тверь)',
    format: 'Региональный этап · 6×6',
    ageGroup: 'Девочки 2012–2013 г.р.',
    year: '2026',
  },
  {
    id: 't4',
    medal: 'cup',
    place: 'ТОП-5',
    title: 'Кубок Верхневолжья по футзалу',
    format: '5-е место из 8 команд · победы 3:0 и 2:1',
    ageGroup: 'Девочки 2011–2012 г.р.',
    year: '2026',
  },
];
