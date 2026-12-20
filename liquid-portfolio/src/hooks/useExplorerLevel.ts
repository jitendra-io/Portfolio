import { useCallback, useState } from 'react';

export interface ExplorerState {
  xp: number;
  level: number;
  rank: string;
  progressPct: number;
  toast: string | null;
  grantXp: (actionId: string, amount: number, label: string) => void;
}

const RANKS = [
  { minXp: 0, level: 1, title: 'Desk Reader' },
  { minXp: 60, level: 2, title: 'Draftsperson' },
  { minXp: 140, level: 3, title: 'Systems Designer' },
  { minXp: 240, level: 4, title: 'Lead Architect' },
  { minXp: 360, level: 5, title: 'Master Folio' },
];

export function useExplorerLevel(): ExplorerState {
  const [xp, setXp] = useState(20);
  const [completed, setCompleted] = useState<Set<string>>(() => new Set(['init']));
  const [toast, setToast] = useState<string | null>(null);

  const currentRank =
    [...RANKS].reverse().find((r) => xp >= r.minXp) ?? RANKS[0];
  const nextRank = RANKS.find((r) => r.minXp > xp);

  const progressPct = nextRank
    ? Math.min(
        100,
        Math.round(
          ((xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100
        )
      )
    : 100;

  const grantXp = useCallback(
    (actionId: string, amount: number, label: string) => {
      if (completed.has(actionId)) return;

      setCompleted((prev) => new Set(prev).add(actionId));
      setXp((prev) => {
        const next = prev + amount;
        const prevLv = ([...RANKS].reverse().find((r) => prev >= r.minXp) ?? RANKS[0]).level;
        const nextRankObj = [...RANKS].reverse().find((r) => next >= r.minXp) ?? RANKS[0];

        if (nextRankObj.level > prevLv) {
          setToast(`LEVEL UP • Lv.${nextRankObj.level} ${nextRankObj.title}`);
        } else {
          setToast(`+${amount} XP • ${label}`);
        }
        setTimeout(() => setToast(null), 2600);
        return next;
      });
    },
    [completed]
  );

  return {
    xp,
    level: currentRank.level,
    rank: currentRank.title,
    progressPct,
    toast,
    grantXp,
  };
}