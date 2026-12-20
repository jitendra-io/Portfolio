import React, { useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { CHAMBERS, type ChamberMeta, GRID_COLS, GRID_ROWS } from '../data/chambers';

interface SpatialViewportProps {
  activeChamber: ChamberMeta;
  onNavigate: (chamber: ChamberMeta) => void;
  renderChamber: (id: string) => React.ReactNode;
}

export const SpatialViewport: React.FC<SpatialViewportProps> = ({
  activeChamber,
  onNavigate,
  renderChamber,
}) => {
  const findAt = (col: number, row: number) =>
    CHAMBERS.find((c) => c.col === col && c.row === row);

  const moveBy = (dc: number, dr: number) => {
    const target = findAt(activeChamber.col + dc, activeChamber.row + dr);
    if (target) onNavigate(target);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.altKey || e.shiftKey) {
        if (e.key === 'ArrowRight') { e.preventDefault(); moveBy(1, 0); }
        if (e.key === 'ArrowLeft')  { e.preventDefault(); moveBy(-1, 0); }
        if (e.key === 'ArrowDown')  { e.preventDefault(); moveBy(0, 1); }
        if (e.key === 'ArrowUp')    { e.preventDefault(); moveBy(0, -1); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChamber]);

  const leftNeighbor = findAt(activeChamber.col - 1, activeChamber.row);
  const rightNeighbor = findAt(activeChamber.col + 1, activeChamber.row);
  const upNeighbor = findAt(activeChamber.col, activeChamber.row - 1);
  const downNeighbor = findAt(activeChamber.col, activeChamber.row + 1);

  return (
    <div className="spatial-viewport">
      {/* 2D Camera Stage */}
      <div
        className="spatial-stage"
        style={{
          width: `${GRID_COLS * 100}vw`,
          height: `${GRID_ROWS * 100}vh`,
          transform: `translate3d(-${activeChamber.col * 100}vw, -${activeChamber.row * 100}vh, 0)`,
        }}
      >
        {CHAMBERS.map((chamber) => {
          const isActive = chamber.id === activeChamber.id;
          return (
            <section
              key={chamber.id}
              className={`spatial-chamber ${isActive ? 'is-active' : 'is-distant'}`}
              style={{
                left: `${chamber.col * 100}vw`,
                top: `${chamber.row * 100}vh`,
              }}
              aria-hidden={!isActive}
            >
              <div className="chamber-scroll-inner">{renderChamber(chamber.id)}</div>
            </section>
          );
        })}
      </div>

      {/* Directional Edge Portals */}
      {leftNeighbor && (
        <button
          className="edge-portal portal-left"
          onClick={() => onNavigate(leftNeighbor)}
          aria-label={`Move left to ${leftNeighbor.title}`}
        >
          <ChevronLeft size={18} />
          <span>{leftNeighbor.title}</span>
        </button>
      )}
      {rightNeighbor && (
        <button
          className="edge-portal portal-right"
          onClick={() => onNavigate(rightNeighbor)}
          aria-label={`Move right to ${rightNeighbor.title}`}
        >
          <span>{rightNeighbor.title}</span>
          <ChevronRight size={18} />
        </button>
      )}
      {upNeighbor && (
        <button
          className="edge-portal portal-up"
          onClick={() => onNavigate(upNeighbor)}
          aria-label={`Ascend to ${upNeighbor.title}`}
        >
          <ChevronUp size={18} />
          <span>{upNeighbor.title}</span>
        </button>
      )}
      {downNeighbor && (
        <button
          className="edge-portal portal-down"
          onClick={() => onNavigate(downNeighbor)}
          aria-label={`Dive to ${downNeighbor.title}`}
        >
          <span>{downNeighbor.title}</span>
          <ChevronDown size={18} />
        </button>
      )}
    </div>
  );
};