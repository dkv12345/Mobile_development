import { Platform } from 'react-native';

/**
 * OffMap North — Warm Editorial Theme (inspired by Seek Sophie)
 */
export const OffMapColors = {
  /** Nền Hero Banner nhấn (vàng chanh cốm ấm) */
  accentCitron: '#E2E47A',
  /** Nền trang kem ấm */
  bgCream: '#F8F4E8',
  /** Nền thẻ Form & Input */
  surfaceWhite: '#FFFFFF',
  /** Chữ tiêu đề, icon chính, viền focus */
  primaryNavy: '#234252',
  /** Nút CTA chính */
  ctaOrange: '#F26419',
  /** Nút CTA chính khi nhấn giữ */
  ctaOrangePressed: '#D85310',
  /** Chữ phụ / mô tả */
  mutedOlive: '#5C695E',
  /** Viền cát cho thẻ & ô nhập */
  borderSand: '#DDD6C5',
  /** Màu thông báo lỗi */
  danger: '#C93B2B',

  /** Màu phụ trợ tinh chỉnh bề mặt */
  inputSurface: '#FCFBF7',
  segmentTrack: '#F1ECE0',
  pillOverlay: 'rgba(35, 66, 82, 0.10)',
  placeholder: '#8B948A',
  dangerBg: '#FDF2F0',
} as const;

export const OffMapFonts = {
  editorialTitle: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
  body: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'sans-serif',
  }),
} as const;

export const OffMapRadius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  heroBottom: 32,
  pill: 999,
} as const;

export const OffMapSpacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;

export const OffMapTheme = {
  colors: OffMapColors,
  fonts: OffMapFonts,
  radius: OffMapRadius,
  spacing: OffMapSpacing,
} as const;
