import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldCheck, Database, Send } from 'lucide-react';
import type { Lang, PastelTone } from '../data/site';

interface PlaneSimProps {
  lang: Lang;
  onPulse?: (tone: PastelTone) => void;
}

type PlaneId = 'clinical' | 'bms' | 'telemetry';

const PLANES: {
  id: PlaneId;
  tone: PastelTone;
  vlan: { en: string; es: string };
  title: { en: string; es: string };
  nodes: string[];
  payload: { en: string; es: string };
}[] = [
  {
    id: 'clinical',
    tone: 'sky',
    vlan: { en: 'Medical VLAN 10', es: 'VLAN Médica 10' },
    title: { en: 'Clinical HL7 Plane', es: 'Plano Clínico HL7' },
    nodes: ['HIS', 'Mirth HL7', 'RIS / PACS'],
    payload: {
      en: 'ORM^O01 study order routed strictly inside Medical VLAN — zero IoT crossover.',
      es: 'Orden ORM^O01 enrutada solo en VLAN Médica — cero cruce hacia IoT edilicio.',
    },
  },
  {
    id: 'bms',
    tone: 'peach',
    vlan: { en: 'Facility VLAN 40', es: 'VLAN Edificio 40' },
    title: { en: 'Building BMS IoT', es: 'BMS Edilicio IoT' },
    nodes: ['Lights/HVAC', 'Sonoff/Modbus', 'MQTT'],
    payload: {
      en: 'Zone HVAC & lighting relay command processed on isolated facility broker.',
      es: 'Comando de iluminación y aires procesado en broker MQTT totalmente separado.',
    },
  },
  {
    id: 'telemetry',
    tone: 'mint',
    vlan: { en: 'Read-Only Poll', es: 'Solo Lectura' },
    title: { en: 'Observability Bus', es: 'Monitoreo Transversal' },
    nodes: ['Telegraf/SNMP', 'Prometheus', 'Grafana'],
    payload: {
      en: 'SNMP switch counters, server metrics & power feeds scraped without bridging planes.',
      es: 'Métricas SNMP de switches, servidores y consumo recolectadas sin puentear planos.',
    },
  },
];

/**
 * Interactive Hospital Plane Packet Simulator for Milestone 4:
 * Balances visual weight with the .glb stages while demonstrating strict VLAN isolation.
 */
export const HospitalPlaneSimulator: React.FC<PlaneSimProps> = ({ lang, onPulse }) => {
  const [activePlane, setActivePlane] = useState<PlaneId>('clinical');
  const [pingCount, setPingCount] = useState(1);

  const current = PLANES.find((p) => p.id === activePlane) ?? PLANES[0];

  const triggerPlane = (id: PlaneId, tone: PastelTone) => {
    setActivePlane(id);
    setPingCount((c) => c + 1);
    onPulse?.(tone);
  };

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface-primary) 78%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div
        className="px-3.5 py-2.5 border-b flex items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-1.5 font-display font-bold text-xs" style={{ color: 'var(--ink-primary)' }}>
          <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--pastel-sky-ink)' }} />
          <span>{lang === 'en' ? 'Live Plane Isolation Simulator' : 'Simulador de Planos Aislados'}</span>
        </div>
        <span className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-subtle)' }}>
          {lang === 'en' ? 'Click a plane to send packet' : 'Pulsa un plano para probar'}
        </span>
      </div>

      <div className="drafting-surface p-3.5 space-y-2">
        {PLANES.map((plane) => {
          const isActive = plane.id === activePlane;
          return (
            <button
              key={plane.id}
              type="button"
              onClick={() => triggerPlane(plane.id, plane.tone)}
              className="w-full text-left rounded-xl border p-2.5 cursor-pointer transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--surface-elevated)' : 'color-mix(in srgb, var(--surface-elevated) 55%, transparent)',
                borderColor: isActive ? `var(--pastel-${plane.tone}-ink)` : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-display font-bold text-[11px]" style={{ color: 'var(--ink-primary)' }}>
                  {plane.title[lang]}
                </span>
                <span
                  className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `var(--pastel-${plane.tone})`,
                    color: `var(--pastel-${plane.tone}-ink)`,
                  }}
                >
                  {plane.vlan[lang]}
                </span>
              </div>

              <div className="relative flex items-center justify-between gap-1.5">
                {plane.nodes.map((node, i) => (
                  <React.Fragment key={node}>
                    <span
                      className="font-mono-tech text-[10px] font-semibold px-2 py-1 rounded-md border shrink-0 z-10"
                      style={{
                        backgroundColor: isActive ? `var(--pastel-${plane.tone})` : 'var(--surface-primary)',
                        color: isActive ? `var(--pastel-${plane.tone}-ink)` : 'var(--ink-secondary)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      {node}
                    </span>
                    {i < plane.nodes.length - 1 && (
                      <div className="relative flex-1 h-[2px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border-hairline)' }}>
                        {isActive && (
                          <motion.span
                            key={`${plane.id}-${pingCount}-${i}`}
                            initial={{ x: '-20%', opacity: 0.2 }}
                            animate={{ x: '110%', opacity: [0.4, 1, 0.3] }}
                            transition={{ duration: 0.85, delay: i * 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-y-0 left-0 w-1/2 rounded-full"
                            style={{ backgroundColor: `var(--pastel-${plane.tone}-ink)` }}
                          />
                        )}
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="px-3.5 py-2 border-t flex items-center gap-2 font-mono-tech text-[11px]"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--ink-secondary)',
        }}
      >
        <Activity className="w-3.5 h-3.5 shrink-0" style={{ color: `var(--pastel-${current.tone}-ink)` }} />
        <span className="truncate">{current.payload[lang]}</span>
      </div>
    </div>
  );
};

interface ProbeItem {
  id: string;
  method: 'GET' | 'POST' | 'TEST';
  path: string;
  latency: string;
  tables: string;
  note: { en: string; es: string };
}

const API_PROBES: ProbeItem[] = [
  {
    id: 'herd',
    method: 'GET',
    path: '/api/hacienda/herd/traceability',
    latency: '14ms',
    tables: 'animals ⋈ health_events ⋈ paddocks',
    note: {
      en: 'Normalized PostgreSQL join returning real-time livestock history for Vue.js dashboards.',
      es: 'Join normalizado en PostgreSQL devolviendo trazabilidad ganadera para Vue.js.',
    },
  },
  {
    id: 'crm',
    method: 'POST',
    path: '/api/wedding-crm/milestones',
    latency: '19ms',
    tables: 'events ⋈ vendors ⋈ budgets',
    note: {
      en: 'Transactional REST endpoint keeping supplier timelines and client budgets consistent.',
      es: 'Endpoint REST transaccional sincronizando proveedores, cronogramas y presupuestos.',
    },
  },
  {
    id: 'qa',
    method: 'TEST',
    path: 'postman + cypress --suite=prod',
    latency: '24/24 OK',
    tables: 'Schema integrity & E2E flows',
    note: {
      en: 'Pre-release API contract assertions & browser E2E checks preventing regressions.',
      es: 'Validaciones de contrato API y pruebas E2E previas a cada pase a producción.',
    },
  },
];

/**
 * Interactive Full-Stack Schema & API Latency Probe for Milestone 5:
 * Gives Milestone 5 interactive engineering depth matching the 3D hardware cards.
 */
export const FullStackSchemaProbe: React.FC<PlaneSimProps> = ({ lang, onPulse }) => {
  const [selectedId, setSelectedId] = useState<string>(API_PROBES[0].id);
  const current = API_PROBES.find((p) => p.id === selectedId) ?? API_PROBES[0];

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface-primary) 78%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div
        className="px-3.5 py-2.5 border-b flex items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-1.5 font-display font-bold text-xs" style={{ color: 'var(--ink-primary)' }}>
          <Database className="w-3.5 h-3.5" style={{ color: 'var(--pastel-sky-ink)' }} />
          <span>{lang === 'en' ? 'Relational Schema & API Probe' : 'Inspector de Esquema y API'}</span>
        </div>
        <span
          className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: 'var(--pastel-mint)',
            color: 'var(--pastel-mint-ink)',
          }}
        >
          {current.latency}
        </span>
      </div>

      <div className="drafting-surface p-3.5 space-y-2">
        {API_PROBES.map((probe) => {
          const active = probe.id === selectedId;
          return (
            <button
              key={probe.id}
              type="button"
              onClick={() => {
                setSelectedId(probe.id);
                onPulse?.('sky');
              }}
              className="w-full text-left rounded-xl border px-3 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--surface-elevated)' : 'color-mix(in srgb, var(--surface-elevated) 55%, transparent)',
                borderColor: active ? 'var(--accent-focus)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="font-mono-tech text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0"
                  style={{
                    backgroundColor: probe.method === 'TEST' ? 'var(--pastel-butter)' : 'var(--pastel-sky)',
                    color: probe.method === 'TEST' ? 'var(--pastel-butter-ink)' : 'var(--pastel-sky-ink)',
                  }}
                >
                  {probe.method}
                </span>
                <span className="font-mono-tech text-[11px] truncate" style={{ color: 'var(--ink-primary)' }}>
                  {probe.path}
                </span>
              </div>
              <Send className="w-3 h-3 shrink-0" style={{ color: active ? 'var(--accent-focus)' : 'var(--ink-subtle)' }} />
            </button>
          );
        })}

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border p-2.5 space-y-1"
          style={{
            backgroundColor: 'var(--surface-elevated)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="font-mono-tech text-[10px] font-semibold" style={{ color: 'var(--accent-focus)' }}>
            SQL / QA: {current.tables}
          </div>
          <div className="text-[11px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
            {current.note[lang]}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
