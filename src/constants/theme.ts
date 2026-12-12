export const lightColors = {
  dark: false,
  primary: '#4F46E5',
  primarySoft: '#EEF0FF',
  primaryBorder: '#C7D2FE',
  primaryTint: '#F8F9FF',
  accent: '#F59E0B',
  accentSoft: '#FEF3C7',
  accentBorder: '#FDE68A',
  accentStrong: '#B45309',
  accentText: '#78350F',
  success: '#10B981',
  successSoft: '#D1FAE5',
  successBorder: '#A7F3D0',
  successText: '#047857',
  successStrong: '#065F46',
  danger: '#EF4444',
  dangerSoft: '#FEE2E2',
  dangerText: '#B91C1C',
  background: '#F6F7FB',
  card: '#FFFFFF',
  text: '#111827',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  codeBg: '#F3F4FF',
  codeText: '#1E1B4B',
};

export type Palette = typeof lightColors;

export const darkColors: Palette = {
  dark: true,
  primary: '#6366F1',
  primarySoft: '#262A4D',
  primaryBorder: '#3B4080',
  primaryTint: '#1B1E30',
  accent: '#F59E0B',
  accentSoft: '#3A2E12',
  accentBorder: '#5C4613',
  accentStrong: '#FBBF24',
  accentText: '#FDE68A',
  success: '#10B981',
  successSoft: '#0F3B2E',
  successBorder: '#1F5C47',
  successText: '#34D399',
  successStrong: '#A7F3D0',
  danger: '#F87171',
  dangerSoft: '#3F1D1D',
  dangerText: '#FCA5A5',
  background: '#0E1018',
  card: '#181B26',
  text: '#F3F4F6',
  textMuted: '#9CA3AF',
  border: '#2A2F3D',
  codeBg: '#20233A',
  codeText: '#E0E7FF',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 };

export const font = {
  title: 28,
  h2: 20,
  h3: 17,
  body: 15,
  small: 13,
  tiny: 11,
};
