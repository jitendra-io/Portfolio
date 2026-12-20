import React from 'react';
import { Compass } from 'lucide-react';
import { CHAMBERS, type ChamberMeta } from '../data/chambers';

interface SpatialRadarProps {
  activeChamber: ChamberMeta;
  onSelect: (chamber: ChamberMeta) => void;
}

export const SpatialRadar: React.FC<SpatialRadarProps> = ({
  activeChamber,
  onSelect,
}) => {
  return (
    <aside className="spatial-radar" aria-label="Spatial navigation mini-map">
      <div className="radar-header">
        <Compass size={13} className="brand-drop" />
        <span>{activeChamber.depthTag}</span>
      </div>

      <div className="radar-grid">
        {CHAMBERS.map((chamber) => {
          const isActive = chamber.id === activeChamber.id;
          return (
            <button
              key={chamber.id}
              type="button"
              onClick={() => onSelect(chamber)}
              className={`radar-cell ${isActive ? 'active' : ''}`}
              title={`${chamber.title} (${chamber.col},${chamber.row})`}
            >
              <span className="radar-dot" />
              <span className="radar-label">{chamber.title}</span>
            </button>
          );
        })}
      </div>

      <div className="radar-hint">Shift + Arrows or click to pan</div>
    </aside>
  );
};