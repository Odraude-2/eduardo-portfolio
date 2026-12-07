export type ThemeId = 'paper' | 'mint' | 'peach' | 'obsidian';

export interface ThemePreset {
  id: ThemeId;
  name: { en: string; es: string };
  note: { en: string; es: string };
  isDark: boolean;
  swatches: [string, string, string];
  three: {
    blobColor: string;
    wireColor: string;
    blockColors: [string, string, string, string, string, string];
    accentGlow: string;
    ambientColor: string;
    keyLightColor: string;
    rimLightColor: string;
    wireOpacity: number;
    roughness: number;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'paper',
    name: { en: 'Textbook Paper', es: 'Papel Técnico' },
    note: { en: 'Warm drafting vellum & pastel washes', es: 'Papel editorial cálido y tonos pastel' },
    isDark: false,
    swatches: ['#F6F4EE', '#CBE0FA', '#C6E8D4'],
    three: {
      blobColor: '#CBE0FA',
      wireColor: '#255392',
      blockColors: ['#CBE0FA', '#C6E8D4', '#F7D4C0', '#F5E6AF', '#CBE0FA', '#C6E8D4'],
      accentGlow: '#255392',
      ambientColor: '#FFFDF8',
      keyLightColor: '#FFFFFF',
      rimLightColor: '#CBE0FA',
      wireOpacity: 0.28,
      roughness: 0.42,
    },
  },
  {
    id: 'mint',
    name: { en: 'Circuit Mint', es: 'Menta Circuito' },
    note: { en: 'Cool archival sheet & sage schematic ink', es: 'Hoja técnica fría y tintes menta' },
    isDark: false,
    swatches: ['#EFF5F2', '#B7E2CB', '#C4DCF7'],
    three: {
      blobColor: '#B7E2CB',
      wireColor: '#1B6142',
      blockColors: ['#B7E2CB', '#C4DCF7', '#F2E5B5', '#B7E2CB', '#F4CFC0', '#C4DCF7'],
      accentGlow: '#1B6142',
      ambientColor: '#F5FBF8',
      keyLightColor: '#FFFFFF',
      rimLightColor: '#B7E2CB',
      wireOpacity: 0.3,
      roughness: 0.38,
    },
  },
  {
    id: 'peach',
    name: { en: 'Studio Clay', es: 'Taller Durazno' },
    note: { en: 'Warm sand monograph & clay accents', es: 'Monografía arena y acentos arcilla' },
    isDark: false,
    swatches: ['#F8F2EC', '#F4C9B3', '#F3E3AA'],
    three: {
      blobColor: '#F4C9B3',
      wireColor: '#99421E',
      blockColors: ['#F4C9B3', '#F3E3AA', '#C6E4D4', '#F4C9B3', '#C8DCF6', '#F3E3AA'],
      accentGlow: '#99421E',
      ambientColor: '#FFF9F4',
      keyLightColor: '#FFFBF5',
      rimLightColor: '#F4C9B3',
      wireOpacity: 0.28,
      roughness: 0.48,
    },
  },
  {
    id: 'obsidian',
    name: { en: 'Obsidian Pastel', es: 'Obsidiana Pastel' },
    note: { en: 'Matte slate manual & soft pastel chalk', es: 'Pizarra mate oscura y trazos pastel' },
    isDark: true,
    swatches: ['#111419', '#A9CCF5', '#A8DFC4'],
    three: {
      blobColor: '#253244',
      wireColor: '#A9CCF5',
      blockColors: ['#A9CCF5', '#A8DFC4', '#F3BEA4', '#F1E1A6', '#A9CCF5', '#A8DFC4'],
      accentGlow: '#A8DFC4',
      ambientColor: '#9DB7D4',
      keyLightColor: '#F2EFE8',
      rimLightColor: '#A8DFC4',
      wireOpacity: 0.42,
      roughness: 0.34,
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'paper';

export function getThemePreset(id: ThemeId): ThemePreset {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}
