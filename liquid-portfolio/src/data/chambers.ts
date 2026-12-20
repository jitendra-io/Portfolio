export interface ChamberMeta {
  id: string;
  title: string;
  shortLabel: string;
  col: number;
  row: number;
  depthTag: string;
  accentShift: string;
}

export const GRID_COLS = 3;
export const GRID_ROWS = 2;

export const CHAMBERS: ChamberMeta[] = [
  {
    id: 'surface',
    title: 'Surface',
    shortLabel: '01 / Home',
    col: 0,
    row: 0,
    depthTag: '0m • SURFACE',
    accentShift: 'rgba(56, 189, 248, 0.16)',
  },
  {
    id: 'projects',
    title: 'Projects Deck',
    shortLabel: '02 / Work',
    col: 1,
    row: 0,
    depthTag: '320m • EPIPELAGIC',
    accentShift: 'rgba(45, 212, 191, 0.16)',
  },
  {
    id: 'blueprint',
    title: 'System Topology',
    shortLabel: '03 / Arch',
    col: 2,
    row: 0,
    depthTag: '780m • TWILIGHT',
    accentShift: 'rgba(99, 102, 241, 0.16)',
  },
  {
    id: 'terminal',
    title: 'Liquid Shell',
    shortLabel: '04 / CLI',
    col: 0,
    row: 1,
    depthTag: '1240m • BATHYAL',
    accentShift: 'rgba(14, 165, 233, 0.18)',
  },
  {
    id: 'sandbox',
    title: 'API Inspector',
    shortLabel: '05 / API',
    col: 1,
    row: 1,
    depthTag: '1800m • MIDNIGHT',
    accentShift: 'rgba(20, 184, 166, 0.18)',
  },
  {
    id: 'pulse',
    title: 'GitHub & Contact',
    shortLabel: '06 / Signal',
    col: 2,
    row: 1,
    depthTag: '2400m • ABYSS',
    accentShift: 'rgba(56, 189, 248, 0.2)',
  },
];