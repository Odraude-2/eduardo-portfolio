export type PageLang = 'en' | 'es';

export interface Bilingual<T = string> {
  en: T;
  es: T;
}

export const SITE_CONFIG = {
  siteUrl: 'https://304400.xyz',
  displayName: 'Eduardo',
  location: 'Santa Cruz, Bolivia',
  email: 'eduarrpp02@gmail.com',
  githubUrl: 'https://github.com/Odraude-2',
  linkedinUrl: 'https://www.linkedin.com/in/eduardo-castillo-vargas/',
  themePickerUrl: 'https://github.com/Odraude-2/omyzsh-theme-pickerv2',
  inputRemapperUrl: 'https://github.com/sezanzeb/input-remapper',
  cfBeaconToken: 'aa404a27333b4c32a7377853734ff78b',
} as const;
