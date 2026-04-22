import '@/global.css';
import { Platform } from 'react-native';

/**
 * Sovereign Ledger Unified Theme
 * Extracted from dashboard mobile overview.
 */
export const Colors = {
  // Brand Identity
  brandBlue: '#0047AB',        // Main portfolio card background
  brandBlueLight: '#1A56B1',   // Gradient / Withdraw button
  brandBlueTransparent: 'rgba(0, 71, 171, 0.1)', // Icon backgrounds

  // Layout & Surfaces
  background: '#F7F8FA',       // Overall screen background
  backgroundElement: '#E1E4E8', // Secondary surfaces (e.g., progress bars, dividers)
  surface: '#FFFFFF',          // Card backgrounds (Allocations, Trend, Ledger)
  
  // Text
  text: '#09090B',             // Primary headings and amounts
  textSecondary: '#6B7280',    // Muted labels (e.g., "Market valuation", "W1, W2")
  textInverted: '#FFFFFF',     // Text on brandBlue (Portfolio balance)

  // Status & Semantics
  success: '#27AE60',          // Positive trends (+12.5%) and Payouts
  destructive: '#C0392B',      // Over-budget alerts and Expenses
  neutral: '#E1E4E8',          // Progress bar tracks and dividers

  // Navigation
  navActive: '#0047AB',        // Selected tab icon/label
  navInactive: '#6B7280',      // Inactive tab icon/label
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded', // Best match for the "Sovereign Ledger" headers
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});


export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;