import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, SLIDING_GRID_DECK, type ThemeMode } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  hint?: string;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const projectActions: CommandAction[] = SLIDING_GRID_DECK.flatMap((slide) =>
      slide.projects.map((p) => ({
        id: `proj-${p.id}`,
        label: p.title,
        group: 'Projects' as const,
        hint: p.subtitle,
        run: () => {
          if (p.link) window.open(p.link, '_blank', 'noopener,noreferrer');
          else document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      }))
    );

    return [
      {
        id: 'nav-work',
        label: 'Jump to Sliding Projects Grid',
        group: 'Navigation',
        hint: '#work',
        run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-github',
        label: `Jump to GitHub Pulse (@${PROFILE.handle})`,
        group: 'Navigation',
        hint: '#github',
        run: () => document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-journey',
        label: 'Jump to Engineering Timeline',
        group: 'Navigation',
        hint: '#journey',
        run: () => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact Dispatch',
        group: 'Navigation',
        hint: '#contact',
        run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'abyss' ? 'Warm Cotton Paper' : 'Charcoal Ink Paper'}`,
        group: 'Actions',
        hint: 'Theme',
        run: onToggleTheme,
      },
      {
        id: 'act-email',
        label: 'Copy Email Address',
        group: 'Actions',
        hint: PROFILE.email,
        run: onCopyEmail,
      },
      {
        id: 'act-github',
        label: `Open github.com/${PROFILE.handle}`,
        group: 'Actions',
        hint: 'External',
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      ...projectActions,
    ];
  }, [theme, onToggleTheme, onCopyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint?.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={18} className="cmd-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, jump to folio, or toggle paper theme..."
            className="cmd-input"
          />
          <button className="glass-icon-btn cmd-close" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 && (
            <div className="cmd-empty">No matching currents found for "{query}".</div>
          )}

          {filtered.map((item, idx) => (
            <button
              key={item.id}
              className={`cmd-item ${idx === activeIdx ? 'selected' : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => {
                item.run();
                onClose();
              }}
            >
              <div className="cmd-item-left">
                {item.id === 'act-theme' ? (
                  theme === 'abyss' ? <Sun size={15} /> : <Moon size={15} />
                ) : item.id === 'act-email' ? (
                  <Copy size={15} />
                ) : item.group === 'Projects' ? (
                  <Sparkles size={15} />
                ) : (
                  <ArrowUpRight size={15} />
                )}
                <span>{item.label}</span>
              </div>
              <span className="cmd-hint">{item.hint}</span>
            </button>
          ))}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>
            <CornerDownLeft size={12} /> Select
          </span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
};