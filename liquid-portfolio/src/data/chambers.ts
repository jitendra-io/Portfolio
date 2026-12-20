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
export const GRID_ROWS = 3;

export const CHAMBERS: ChamberMeta[] = [
  {
    id: 'surface',
    title: 'Index',
    shortLabel: '01 / Home',
    col: 0,
    row: 0,
    depthTag: 'FOLIO 01 • INDEX',
    accentShift: 'rgba(196, 154, 108, 0.04)',
  },
  {
    id: 'projects',
    title: 'Projects Deck',
    shortLabel: '02 / Work',
    col: 1,
    row: 0,
    depthTag: 'FOLIO 02 • ARCHIVE',
    accentShift: 'rgba(138, 168, 150, 0.04)',
  },
  {
    id: 'blueprint',
    title: 'System Topology',
    shortLabel: '03 / Arch',
    col: 2,
    row: 0,
    depthTag: 'FOLIO 03 • TOPOLOGY',
    accentShift: 'rgba(134, 156, 176, 0.04)',
  },
  {
    id: 'terminal',
    title: 'Command Shell',
    shortLabel: '04 / CLI',
    col: 0,
    row: 1,
    depthTag: 'FOLIO 04 • CONSOLE',
    accentShift: 'rgba(168, 153, 132, 0.04)',
  },
  {
    id: 'sandbox',
    title: 'API Inspector',
    shortLabel: '05 / API',
    col: 1,
    row: 1,
    depthTag: 'FOLIO 05 • API SPEC',
    accentShift: 'rgba(123, 150, 156, 0.04)',
  },
  {
    id: 'pulse',
    title: 'GitHub & Contact',
    shortLabel: '06 / Signal',
    col: 2,
    row: 1,
    depthTag: 'FOLIO 06 • DISPATCH',
    accentShift: 'rgba(190, 134, 124, 0.04)',
  },
  {
    id: 'journey',
    title: 'Journey Wave',
    shortLabel: '07 / Path',
    col: 0,
    row: 2,
    depthTag: 'FOLIO 07 • CHRONICLE',
    accentShift: 'rgba(163, 176, 156, 0.04)',
  },
  {
    id: 'skills',
    title: '3D Skill Stacks',
    shortLabel: '08 / Skills',
    col: 1,
    row: 2,
    depthTag: 'FOLIO 08 • MATRIX',
    accentShift: 'rgba(159, 137, 129, 0.04)',
  },
  {
    id: 'vault',
    title: 'Architecture Vault',
    shortLabel: '09 / ADRs',
    col: 2,
    row: 2,
    depthTag: 'FOLIO 09 • ADRs',
    accentShift: 'rgba(176, 154, 130, 0.04)',
  },
];
