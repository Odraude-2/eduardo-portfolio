import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowUpRight,
  Copy,
  Printer,
  Palette,
  Languages,
  Cpu,
  User,
  FlaskConical,
  GitBranch,
  Mail,
  Milestone,
  Terminal,
} from 'lucide-react';
import { CASE_STUDIES, MILESTONES, UI_COPY, type Lang } from '../data/site';

interface CommandAction {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  onCycleTheme: () => void;
  onOpenCase: (id: string) => void;
  onCopyEmail: () => void;
  onPrintCv: () => void;
  onOpenTerminal?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lang,
  onToggleLang,
  onCycleTheme,
  onOpenCase,
  onCopyEmail,
  onPrintCv,
  onOpenTerminal,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const actions: CommandAction[] = useMemo(() => {
    const navGroup = lang === 'en' ? 'Sections' : 'Secciones';
    const msGroup = lang === 'en' ? 'Milestones' : 'Hitos';
    const casesGroup = lang === 'en' ? 'Architecture' : 'Arquitectura';
    const actGroup = lang === 'en' ? 'Actions' : 'Acciones';

    return [
      {
        id: 'nav-milestones',
        label: UI_COPY.nav.milestones[lang],
        group: navGroup,
        icon: <Milestone className="w-4 h-4" />,
        run: () => jumpTo('milestones'),
      },
      {
        id: 'nav-experience',
        label: UI_COPY.nav.experience[lang],
        group: navGroup,
        icon: <User className="w-4 h-4" />,
        run: () => jumpTo('experience'),
      },
      {
        id: 'nav-oss',
        label: UI_COPY.nav.opensource[lang],
        group: navGroup,
        icon: <GitBranch className="w-4 h-4" />,
        run: () => jumpTo('opensource'),
      },
      {
        id: 'nav-lab',
        label: UI_COPY.nav.lab[lang],
        group: navGroup,
        icon: <FlaskConical className="w-4 h-4" />,
        run: () => jumpTo('lab'),
      },
      {
        id: 'nav-contact',
        label: UI_COPY.nav.contact[lang],
        group: navGroup,
        icon: <Mail className="w-4 h-4" />,
        run: () => jumpTo('contact'),
      },
      ...MILESTONES.map((m) => ({
        id: `ms-${m.id}`,
        label: m.tag[lang],
        group: msGroup,
        icon: <Cpu className="w-4 h-4" />,
        run: () => jumpTo(`milestone-${m.id}`),
      })),
      ...CASE_STUDIES.map((cs) => ({
        id: `case-${cs.id}`,
        label: cs.title[lang],
        group: casesGroup,
        icon: <ArrowUpRight className="w-4 h-4" />,
        run: () => {
          onClose();
          onOpenCase(cs.id);
        },
      })),
      {
        id: 'act-email',
        label: UI_COPY.hero.copyEmail[lang],
        group: actGroup,
        icon: <Copy className="w-4 h-4" />,
        run: () => {
          onClose();
          onCopyEmail();
        },
      },
      {
        id: 'act-cv',
        label: UI_COPY.contact.printAction[lang],
        group: actGroup,
        icon: <Printer className="w-4 h-4" />,
        run: () => {
          onClose();
          onPrintCv();
        },
      },
      {
        id: 'act-theme',
        label: lang === 'en' ? 'Cycle Theme Mixer Palette' : 'Cambiar Paleta (Theme Mixer)',
        group: actGroup,
        icon: <Palette className="w-4 h-4" />,
        run: () => onCycleTheme(),
      },
      {
        id: 'act-terminal',
        label: lang === 'en' ? 'Open SysAdmin Terminal (`)' : 'Abrir Terminal SysAdmin (`)',
        group: actGroup,
        icon: <Terminal className="w-4 h-4" />,
        run: () => {
          onClose();
          onOpenTerminal?.();
        },
      },
      {
        id: 'act-lang',
        label: lang === 'en' ? 'Switch Language to Español' : 'Cambiar Idioma a English',
        group: actGroup,
        icon: <Languages className="w-4 h-4" />,
        run: () => onToggleLang(),
      },
    ];
  }, [lang, onClose, onCopyEmail, onCycleTheme, onOpenCase, onPrintCv, onOpenTerminal, onToggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="cmd-palette-overlay fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0"
            onClick={onClose}
            style={{ backgroundColor: 'rgba(14, 17, 24, 0.44)', backdropFilter: 'blur(3px)' }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border overflow-hidden"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              borderColor: 'var(--border-strong)',
              boxShadow: '0 22px 54px rgba(14, 17, 24, 0.22)',
            }}
          >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.cmd.placeholder[lang]}
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--ink-primary)' }}
          />
          <span
            className="font-mono-tech text-[11px] px-2 py-0.5 rounded border shrink-0"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-subtle)',
            }}
          >
            ESC
          </span>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm" style={{ color: 'var(--ink-subtle)' }}>
              {UI_COPY.cmd.empty[lang]}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--pastel-sky)' : 'transparent',
                    color: active ? 'var(--pastel-sky-ink)' : 'var(--ink-primary)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 opacity-80">{item.icon}</span>
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  <span className="font-mono-tech text-[11px] opacity-70 shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
