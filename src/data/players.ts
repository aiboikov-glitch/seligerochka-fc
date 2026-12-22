export type LineGroup = 'GK' | 'DEF' | 'MID' | 'FWD';
export type CardTier = 'gold' | 'totw' | 'hero';

export interface PlayerStats {
  pac: number; // Скорость / DIV (Нырки для вратаря)
  sho: number; // Удар / HAN (Игра руками)
  pas: number; // Пас / KIC (Вынос)
  dri: number; // Дриблинг / REF (Рефлексы)
  def: number; // Защита / SPD (Скорость)
  phy: number; // Физика / POS (Позиция)
}

export interface Player {
  id: string;
  number: number;
  defaultName: string;
  position: string;
  positionRu: string;
  line: LineGroup;
  rating: number;
  tier: CardTier;
  photo: string;
  foot: 'Правая' | 'Левая' | 'Обе';
  playstyles: string[];
  stats: PlayerStats;
}

/**
 * Список игроков ЖФК «Селигерочка».
 * Имена можно заменить прямо здесь в поле defaultName
 * или через кнопку «Редактировать имена» прямо на сайте.
 */
export const INITIAL_PLAYERS: Player[] = [
  {
    id: 'p1',
    number: 1,
    defaultName: 'ИГРОК #1',
    position: 'GK',
    positionRu: 'Вратарь',
    line: 'GK',
    rating: 85,
    tier: 'hero',
    photo: './images/players/player-01.jpg',
    foot: 'Правая',
    playstyles: ['Стена ворот', 'Реакция+'],
    stats: { pac: 86, sho: 84, pas: 79, dri: 88, def: 64, phy: 85 },
  },
  {
    id: 'p2',
    number: 8,
    defaultName: 'ИГРОК #8',
    position: 'CB',
    positionRu: 'Центральный защитник',
    line: 'DEF',
    rating: 83,
    tier: 'gold',
    photo: './images/players/player-02.jpg',
    foot: 'Правая',
    playstyles: ['Перехват+', 'Верховая борьба'],
    stats: { pac: 78, sho: 65, pas: 76, dri: 72, def: 86, phy: 85 },
  },
  {
    id: 'p3',
    number: 14,
    defaultName: 'ИГРОК #14',
    position: 'CM',
    positionRu: 'Центральный полузащитник',
    line: 'MID',
    rating: 84,
    tier: 'totw',
    photo: './images/players/player-03.jpg',
    foot: 'Правая',
    playstyles: ['Видение поля+', 'Неутомимость'],
    stats: { pac: 82, sho: 78, pas: 86, dri: 85, def: 77, phy: 80 },
  },
  {
    id: 'p4',
    number: 20,
    defaultName: 'ИГРОК #20',
    position: 'ST',
    positionRu: 'Центральный нападающий',
    line: 'FWD',
    rating: 86,
    tier: 'gold',
    photo: './images/players/player-04.jpg',
    foot: 'Правая',
    playstyles: ['Точный удар+', 'Рывок'],
    stats: { pac: 88, sho: 87, pas: 78, dri: 85, def: 48, phy: 79 },
  },
  {
    id: 'p5',
    number: 11,
    defaultName: 'ИГРОК #11',
    position: 'RW',
    positionRu: 'Правый вингер',
    line: 'FWD',
    rating: 82,
    tier: 'gold',
    photo: './images/players/player-05.jpg',
    foot: 'Правая',
    playstyles: ['Быстрый шаг+', 'Навес'],
    stats: { pac: 87, sho: 79, pas: 80, dri: 84, def: 52, phy: 72 },
  },
  {
    id: 'p6',
    number: 7,
    defaultName: 'ИГРОК #7',
    position: 'CAM',
    positionRu: 'Атакующий полузащитник',
    line: 'MID',
    rating: 84,
    tier: 'hero',
    photo: './images/players/player-06.jpg',
    foot: 'Обе',
    playstyles: ['Разрезающий пас+', 'Технарь'],
    stats: { pac: 83, sho: 81, pas: 87, dri: 86, def: 62, phy: 74 },
  },
  {
    id: 'p7',
    number: 4,
    defaultName: 'ИГРОК #4',
    position: 'LB',
    positionRu: 'Левый защитник',
    line: 'DEF',
    rating: 81,
    tier: 'gold',
    photo: './images/players/player-07.jpg',
    foot: 'Левая',
    playstyles: ['Подкат', 'Подключение в атаку'],
    stats: { pac: 83, sho: 64, pas: 77, dri: 76, def: 82, phy: 78 },
  },
  {
    id: 'p8',
    number: 10,
    defaultName: 'ИГРОК #10',
    position: 'LW',
    positionRu: 'Левый вингер',
    line: 'FWD',
    rating: 85,
    tier: 'totw',
    photo: './images/players/player-08.jpg',
    foot: 'Правая',
    playstyles: ['Дриблинг+', 'Дальний удар'],
    stats: { pac: 89, sho: 83, pas: 82, dri: 88, def: 50, phy: 71 },
  },
  {
    id: 'p9',
    number: 28,
    defaultName: 'ИГРОК #28',
    position: 'CF',
    positionRu: 'Оттянутый форвард',
    line: 'FWD',
    rating: 83,
    tier: 'gold',
    photo: './images/players/player-09.jpg',
    foot: 'Правая',
    playstyles: ['Игра в касание', 'Голевое чутьё'],
    stats: { pac: 84, sho: 84, pas: 79, dri: 82, def: 54, phy: 78 },
  },
  {
    id: 'p10',
    number: 26,
    defaultName: 'ИГРОК #26',
    position: 'CDM',
    positionRu: 'Опорный полузащитник',
    line: 'MID',
    rating: 82,
    tier: 'gold',
    photo: './images/players/player-10.jpg',
    foot: 'Правая',
    playstyles: ['Отбор+', 'Первый пас'],
    stats: { pac: 77, sho: 70, pas: 81, dri: 78, def: 84, phy: 83 },
  },
  {
    id: 'p11',
    number: 17,
    defaultName: 'ИГРОК #17',
    position: 'RB',
    positionRu: 'Правый защитник',
    line: 'DEF',
    rating: 81,
    tier: 'gold',
    photo: './images/players/player-11.jpg',
    foot: 'Правая',
    playstyles: ['Плотность', 'Выносливость'],
    stats: { pac: 81, sho: 66, pas: 76, dri: 75, def: 83, phy: 81 },
  },
  {
    id: 'p12',
    number: 9,
    defaultName: 'ИГРОК #9',
    position: 'ST',
    positionRu: 'Нападающий',
    line: 'FWD',
    rating: 84,
    tier: 'totw',
    photo: './images/players/player-12.jpg',
    foot: 'Правая',
    playstyles: ['Удар с лёта+', 'Прессинг'],
    stats: { pac: 86, sho: 85, pas: 77, dri: 84, def: 49, phy: 77 },
  },
];
