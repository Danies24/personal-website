import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			// Small text stops shrinking before it gets hard to read (see the html font-size rule).
			fontSize: {
				xs: ['max(0.75rem, 11px)', { lineHeight: '1.35' }],
				sm: ['max(0.875rem, 12px)', { lineHeight: '1.45' }],
				base: ['max(1rem, 13px)', { lineHeight: '1.5' }],
				lg: ['max(1.125rem, 14px)', { lineHeight: '1.55' }]
			},
			fontFamily: {
				display: ['"Space Grotesk"', 'sans-serif'],
				sans: ['Inter', 'sans-serif'],
				serif: ['Fraunces', 'serif'],
				mono: ['"JetBrains Mono"', 'monospace'],
				tamil: ['"Noto Sans Tamil"', 'sans-serif']
			},
			colors: {
				// Theme-aware surfaces: values live in src/index.css (dark default, light via data-theme).
				ink: 'rgb(var(--c-ink) / <alpha-value>)',
				surface: 'rgb(var(--c-surface) / <alpha-value>)',
				line: 'rgb(var(--c-line) / <alpha-value>)',
				paper: 'rgb(var(--c-paper) / <alpha-value>)',
				soft: 'rgb(var(--c-soft) / <alpha-value>)',
				edge: 'rgb(var(--c-edge) / <alpha-value>)',
				dim: 'rgb(var(--c-dim) / <alpha-value>)',
				well: 'rgb(var(--c-well) / <alpha-value>)',
				well2: 'rgb(var(--c-well2) / <alpha-value>)',
				// Fixed: text on bright colours, and the cream sticker/branch colour.
				onbright: '#0B0B0F',
				cream: '#F4F1EA',
				lime: '#C6FF3D',
				marigold: '#FF9F1C',
				kanji: '#FF3D8B',
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				card: '1.5rem',
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
