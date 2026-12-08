import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { SITE_CONFIG, type Lang } from '../data/site';

interface TerminalEasterEggProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onOpenCv: () => void;
  onCopyEmail: () => void;
}

interface TermLine {
  id: number;
  kind: 'cmd' | 'out';
  text: string;
}

const QUICK_CMDS = ['neofetch', 'cluster --status', 'stack', 'uptime', 'contact', 'cv'];

export const TerminalEasterEgg: React.FC<TerminalEasterEggProps> = ({
  open,
  lang,
  onClose,
  onOpenCv,
  onCopyEmail,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 1,
      kind: 'out',
      text:
        lang === 'en'
          ? 'Welcome to eduardo@infra — type "help" or click a command below.'
          : 'Bienvenido a eduardo@infra — escribe "help" o pulsa un comando.',
    },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const runCmd = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const push = (kind: 'cmd' | 'out', text: string) => {
      const id = nextId.current++;
      setLines((prev) => [...prev.slice(-28), { id, kind, text }]);
    };

    push('cmd', `eduardo@infra:~$ ${raw.trim()}`);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'help') {
      push('out', 'Commands: neofetch | cluster --status | stack | uptime | contact | cv | clear');
      return;
    }

    if (cmd === 'neofetch') {
      push(
        'out',
        [
          'eduardo@infra-core',
          '------------------',
          'Role:      IT Infrastructure Lead · SysAdmin · Full-Stack',
          'OS:        Debian / Ubuntu Server / Arch / NixOS / Windows Server 2019',
          'Virt:      Proxmox VE + PBS/PDM · VMware ESXi · Docker/Podman',
          'Network:   Cisco · MikroTik · WatchGuard · OPNsense · WireGuard/Tailscale',
          'AI Node:   6× NVIDIA DGX Spark (768 GB Unified · 100GbE QSFP28)',
          `GitHub:    ${SITE_CONFIG.githubUrl}`,
        ].join('\n')
      );
      return;
    }

    if (cmd.startsWith('cluster')) {
      push(
        'out',
        [
          'CLUSTER: 6× NVIDIA DGX Spark  [ONLINE]',
          'MEMORY:  768 GB Unified Pool  (6 × 128 GB)',
          'FABRIC:  100GbE QSFP28 Optical Interconnect',
          'ENGINE:  vLLM + llama.cpp RPC (Speculative Decoding) behind Bifrost Proxy',
          'ISOLATION: 100% On-Premise — zero cloud data egress',
        ].join('\n')
      );
      return;
    }

    if (cmd === 'stack') {
      push(
        'out',
        [
          '[Langs]   Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL',
          '[Web]     Vue.js, Angular, Node.js, .NET, PostgreSQL, Postman, Cypress',
          '[Infra]   Proxmox VE/PBS/PDM, VMware ESXi, Linux, Active Directory',
          '[NetSec]  Cisco, MikroTik, VLANs, WatchGuard, OPNsense, Cloudflare Tunnels',
          '[Health]  Mirth Connect HL7 (RIS/PACS) | Separate BMS IoT (MQTT/Modbus)',
          '[Monitor] Telegraf, SNMP, API Collectors -> Prometheus & Grafana',
        ].join('\n')
      );
      return;
    }

    if (cmd === 'uptime') {
      push(
        'out',
        'up 24/7 · Hospital Universitario Martín Dockweiler (Lead · 4 engineers) · SLA nominal'
      );
      return;
    }

    if (cmd === 'contact') {
      onCopyEmail();
      push('out', `Email copied: ${SITE_CONFIG.email} · GitHub: ${SITE_CONFIG.githubUrl}`);
      return;
    }

    if (cmd === 'cv') {
      onClose();
      onOpenCv();
      return;
    }

    push('out', `bash: ${cmd}: command not found. Try "help" or "neofetch".`);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive SysAdmin Terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0"
            style={{ backgroundColor: 'rgba(14, 17, 24, 0.54)', backdropFilter: 'blur(4px)' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="relative z-10 w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl"
            style={{
              backgroundColor: '#11151C',
              borderColor: 'rgba(203, 224, 250, 0.22)',
              color: '#E6EDF3',
            }}
          >
            {/* Titlebar */}
            <div
              className="px-4 py-3 border-b flex items-center justify-between gap-2"
              style={{ borderColor: 'rgba(203, 224, 250, 0.12)', backgroundColor: '#161B24' }}
            >
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#CBE0FA]">
                <TerminalIcon className="w-4 h-4 text-[#A8E6CF]" />
                <span>eduardo@infra — zsh</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close terminal' : 'Cerrar terminal'}
                className="p-1 rounded-lg hover:bg-white/10 text-[#9CA3AF] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick clickable command pills */}
            <div
              className="px-4 py-2 border-b flex flex-wrap items-center gap-1.5"
              style={{ borderColor: 'rgba(203, 224, 250, 0.10)', backgroundColor: '#131821' }}
            >
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCmd(c)}
                  className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md border cursor-pointer hover:bg-white/10"
                  style={{
                    borderColor: 'rgba(203, 224, 250, 0.16)',
                    color: '#CBE0FA',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Scrollable Output */}
            <div
              ref={bodyRef}
              className="p-4 h-[280px] overflow-y-auto font-mono-tech text-xs space-y-2 leading-relaxed"
            >
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className="whitespace-pre-wrap break-words font-mono-tech"
                  style={{ color: line.kind === 'cmd' ? '#A8E6CF' : '#D5DCE6' }}
                >
                  {line.text}
                </pre>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCmd(input);
                setInput('');
              }}
              className="px-4 py-3 border-t flex items-center gap-2 font-mono-tech text-xs"
              style={{ borderColor: 'rgba(203, 224, 250, 0.12)', backgroundColor: '#151A23' }}
            >
              <span className="text-[#A8E6CF] shrink-0">eduardo@infra:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="neofetch"
                className="w-full bg-transparent outline-none text-white placeholder:text-white/30"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
