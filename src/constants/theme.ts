import { Platform } from 'react-native';

export const Colors = {
	background: '#F5F7FB',
	surface: '#FFFFFF',
	text: '#101828',
	textSecondary: '#667085',
	textInverted: '#FFFFFF',
	brandBlue: '#2459FF',
	brandBlueLight: '#EAF1FF',
	brandBlueTransparent: 'rgba(36, 89, 255, 0.12)',
	success: '#16A34A',
	destructive: '#D92D20',
	neutral: '#E4E7EC',
	navActive: '#2459FF',
	navInactive: '#98A2B3',
} as const;

export const Spacing = {
	half: 4,
	one: 8,
	two: 12,
	three: 16,
	four: 20,
	five: 24,
	six: 32,
} as const;

export const Fonts = {
	mono: Platform.select({
		ios: 'Menlo',
		android: 'monospace',
		default: 'monospace',
	}),
} as const;

export const MaxContentWidth = 480;

export type ThemeColor = keyof typeof Colors;
