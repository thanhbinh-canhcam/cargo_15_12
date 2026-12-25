const plugin = require("tailwindcss/plugin");
function setClamp (min, max = min) {
	const minPx = parseFloat(min);
	const maxPx = parseFloat(max);
	const maxValue = (maxPx / 1920) * 100 + "rem";
	return `clamp(${minPx}px, ${maxValue}, ${maxValue})`;
}
function r (value) {
	return (value / 1920) * 100 + "rem";
}
module.exports = {
	content: ["./dist/**/*.{html,js}", "./src/pages/**/*.{html,pug}", "./src/components/**/*.{html,pug,sass,js}", "./plugins/**/*.{html,pug,js}"],
	theme: {
		aspectRatio: {
			auto: "auto",
			square: "1 / 1",
			video: "16 / 9",
			1: "1",
			2: "2",
			3: "3",
			4: "4",
			5: "5",
			6: "6",
			7: "7",
			8: "8",
			9: "9",
			10: "10",
			11: "11",
			12: "12",
			13: "13",
			14: "14",
			15: "15",
			16: "16",
		},
		screens: {
			xs: "320px",
			// => @media (min-width: 320px) { ... }
			sm: "576px",
			// => @media (min-width: 576px) { ... }

			md: "768px",
			// => @media (min-width: 960px) { ... }

			lg: "1024px",
			// => @media (min-width: 1440px) { ... }

			xl: "1200px",
			// => @media (min-width: 1440px) { ... }
			"-xs": {
				max: "409.98px",
			},
			"-sm": {
				max: "575.98px",
			},
			"-md": {
				max: "767.98px",
			},
			"-lg": {
				max: "1023.98px",
			},
			"-xl": {
				max: "1199.98px",
			},
		},
		borderWidth: {
			DEFAULT: "1px",
			0: "0px",
			2: "calc(2/1920*100rem)",
			3: "calc(3/1920*100rem)",
			4: "calc(4/1920*100rem)",
			8: "calc(8/1920*100rem)",
		},
		container: {
			center: true,
			padding: {
				DEFAULT: "15px",
				md: "30px",
				xl: "calc(32/1920*100rem)",
			},
			screens: {
				xs: "100vw",
				sm: "100vw",
				md: "100vw",
				lg: "1024px",
				xl: "calc(1440/1920*100rem)",
			},
		},
		fontFamily: {
			primary: ["Exo", "sans-serif"],
			secondary: ["DM Sans", "sans-serif"],
			awesome: ['"Font Awesome 6 Pro"'],
			awesomeSharp: ['"Font Awesome 6 Sharp"'],
		},
		fontSize: {
			0: ["0", { lineHeight: "0" }],
			xs: ["clamp(10px,calc(12/1920*100rem),calc(12/1920*100rem))", , { lineHeight: "1.2" }],
			sm: ["clamp(14px,calc(14/1920*100rem),calc(14/1920*100rem))", , { lineHeight: "1.2" }],
			base: ["clamp(14px,calc(16/1920*100rem),calc(16/1920*100rem))", , { lineHeight: "1.2" }],
			"15px": ["clamp(15px,calc(15/1920*100rem),calc(15/1920*100rem))", , { lineHeight: "1.2" }],
			lg: ["calc(18/1920*100rem)", , { lineHeight: "1.2" }],
			xl: ["calc(20/1920*100rem)", , { lineHeight: "1.2" }],
			"2xl": ["clamp(18px,calc(24/1920*100rem),calc(24/1920*100rem))"],
			"3xl": ["calc(30/1920*100rem)"],
			"4xl": ["calc(36/1920*100rem)"],
			"5xl": ["calc(40/1920*100rem)"],
			"6xl": ["calc(48/1920*100rem)"],
			"7xl": ["calc(72/1920*100rem)", { lineHeight: "1" }],
			"8xl": ["calc(84/1920*100rem)", { lineHeight: "1" }],
			"9xl": ["calc(96/1920*100rem)", { lineHeight: "1" }],
			28: ["calc(28/1920*100rem)", { lineHeight: 1.5 }],
			30: ["calc(30/1920*100rem)", { lineHeight: "calc(38/1920*100rem)" }],
			38: ["calc(38/1920*100rem)", { lineHeight: "calc(46/1920*100rem)" }],
			32: ["calc(32/1920*100rem)"],
			40: ["calc(40/1920*100rem)"],
			42: ["calc(42/1920*100rem)"],
			64: ["calc(64/1920*100rem)"],
		},
		spacing: {
			0: "0px",
			0.25: "calc(1/1920*100rem) /* 1px */",
			0.5: "calc(2/1920*100rem) /* 2px */",
			0.75: "calc(3/1920*100rem) /* 3px */",
			1: "calc(4/1920*100rem) /* 4px */",
			1.25: "calc(5/1920*100rem) /* 5px */",
			1.5: "calc(6/1920*100rem) /* 6px */",
			1.75: "calc(7/1920*100rem) /* 7px */",
			2: "calc(8/1920*100rem) /* 8px */",
			2.25: "calc(9/1920*100rem) /* 9px */",
			2.5: "calc(10/1920*100rem) /* 10px */",
			2.75: "calc(11/1920*100rem) /* 11px */",
			3: "calc(12/1920*100rem) /* 12px */",
			3.25: "calc(13/1920*100rem) /* 13px */",
			3.5: "calc(14/1920*100rem) /* 14px */",
			3.75: "calc(15/1920*100rem) /* 15px */",
			4: "calc(16/1920*100rem) /* 16px */",
			4.25: "calc(17/1920*100rem) /* 17px */",
			4.5: "calc(18/1920*100rem) /* 18px */",
			4.75: "calc(19/1920*100rem) /* 19px */",
			5: "calc(20/1920*100rem) /* 20px */",
			5.5: "calc(22/1920*100rem) /* 22px */",
			6: "calc(24/1920*100rem) /* 24px */",
			6.5: "calc(26/1920*100rem) /* 26px */",
			7: "calc(28/1920*100rem) /* 28px */",
			7.5: "calc(30/1920*100rem) /* 30px */",
			8: "calc(32/1920*100rem) /* 32px */",
			8.5: "calc(34/1920*100rem) /* 34px */",
			8.75: "calc(35/1920*100rem) /* 35px */",
			9: "calc(36/1920*100rem) /* 36px */",
			9.5: "calc(38/1920*100rem) /* 38px */",
			10: "calc(40/1920*100rem) /* 40px */",
			11: "calc(44/1920*100rem) /* 44px */",
			12: "calc(48/1920*100rem) /* 48px */",
			12.5: "calc(50/1920*100rem) /* 50px */",
			13: "calc(52/1920*100rem) /* 52px */",
			14: "calc(56/1920*100rem) /* 56px */",
			15: "calc(60/1920*100rem) /* 60px */",
			16: "calc(64/1920*100rem) /* 64px */",
			17: "calc(68/1920*100rem) /* 68px */",
			17.5: "calc(70/1920*100rem) /* 70px */",
			18: "calc(72/1920*100rem) /* 72px */",
			19: "calc(76/1920*100rem) /* 76px */",
			20: "calc(80/1920*100rem) /* 80px */",
			22.5: "calc(90/1920*100rem) /* 90px */",
			23: "calc(94/1920*100rem) /* 94px */",
			24: "calc(96/1920*100rem) /* 96px */",
			25: "calc(100/1920*100rem) /* 100px */",
			27.5: "calc(110/1920*100rem) /* 110px */",
			28: "calc(112/1920*100rem) /* 112px */",
			30: "calc(120/1920*100rem) /* 120px */",
			32: "calc(128/1920*100rem) /* 128px */",
			36: "calc(144/1920*100rem) /* 144px */",
			40: "calc(160/1920*100rem) /* 160px */",
			42: "calc(160/1920*100rem) /* 168px */",
			44: "calc(176/1920*100rem) /* 176px */",
			48: "calc(192/1920*100rem) /* 192px */",
			48: "calc(192/1920*100rem) /* 192px */",
			50: "calc(200/1920*100rem) /* 200px */",
			56: "calc(224/1920*100rem) /* 224px */",
			60: "calc(240/1920*100rem) /* 240px */",
			full: "100%",
			screen: "100vw",
			"2full": "200%",
		},
		scale: {
			0: "0",
			50: ".5",
			70: ".70",
			75: ".75",
			80: ".8",
			85: ".85",
			90: ".9",
			95: ".95",
			100: "1",
			105: "1.05",
			110: "1.1",
			115: "1.15",
			120: "1.2",
			125: "1.25",
			150: "1.5",
			200: "2",
		},
		opacity: {
			0: "0",
			10: "0.1",
			15: "0.15",
			20: "0.2",
			25: "0.25",
			30: "0.3",
			35: "0.35",
			40: "0.4",
			45: "0.45",
			50: "0.5",
			55: "0.55",
			60: "0.6",
			65: "0.65",
			70: "0.7",
			75: "0.75",
			80: "0.8",
			85: "0.85",
			90: "0.9",
			95: "0.95",
			100: "1",
		},
		outlineOffset: {
			0: "0px",
			1: "1px",
			2: "calc(2/1920*100rem)",
			3: "calc(3/1920*100rem)",
			4: "calc(4/1920*100rem)",
			5: "calc(5/1920*100rem)",
			8: "calc(8/1920*100rem)",
		},
		extend: {
			colors: {
				transparent: "transparent",
				"primary": {
					"1": "#fafafa",
					"2": "#a3a3a3",
					"3": "#0a0a0a",
					"4": "#1D55A0",
					"5": "#404040",
					"6": "#d4d4d4",
					"7": "#e5e5e5",
					"8": "#171717",
					"9": "#262626",
					"10": "#737373",
					"11": "#eeeeee",
					"12": "#525252",
					"13": "#000000",
					"14": "#68758c",
					"15": "#020d16",
				},
				"brand": {
					"blue": "#1D55A0",
					"navy": "#0B1F3A",
					"navy-mid": "#133A6E",
					"ice": "#EAF1FA",
					"warm": "#F9FAFB",
					"warm-deep": "#F1F3F6",
					"silver": "#CBD2DC",
					"ember": "#E4572E",
					"ember-hover": "#C94620",
					"silver-50": "#F9FAFB",
					"silver-100": "#F1F3F6",
					"silver-200": "#E2E6EC",
					"silver-300": "#CBD2DC",
					"silver-400": "#94A3B8",
					"ink": "#0F172A",
					"ink-muted": "#475569",
				},
				"neutral": {
					"50": "#f6f6f6",
					"100": "#efefef",
					"200": "#e9e9e9",
					"300": "#d4d3d3",
					"400": "#bdbcbc",
					"500": "#a8a6a7",
					"600": "#918f90",
					"700": "#7b7979",
					"800": "#666364",
					"900": "#4f4c4d",
					"950": "#3a3637",
					"White": "#ffffff",
					"Black": "#242021",
					"000000": "#000000"
				},
				social: {
					messenger: "#0a7cff",
					zalo: "#0068ff",
				},
				success: "#1f7a4d",
				optional: {
					1: "#150f96",
					2: "#6e27c5",
					3: "#e41913",
					4: "#7acb00",
					5: "#01c1d6",
					6: "#ff6600",
					7: "#ffe500",
					8: "#ff0198",
				},
				"body-text": {
					11: "#111111",
					66: "#666666",
					33: "#333333",
					55: "#555555",
					99: "#999999",
				},
				stroke: {
					ED: "#EDEDED",
					E0: "#E0E0E0",
					CC: "#CCCCCC",
					F2: "#F2EDE8",
					// Kẻ ấm trên nền cream (khu tài khoản)
					DC: "#EDE7DC",
					// Viền trong của panel đăng nhập
					D9: "#d9cdb8",
				},
				background: {
					2: "#F5F5F5",
					cream: "#FBF8F5",
					blush: "#EFDEDA",
					light2: "#FEFBF7",
					D9: "#D9D9D9",
				},
				olive: "#33301F",
				gold: {
					DEFAULT: "#b08747",
					soft: "#f5f3ee",
					// Vàng đậm cho chữ nhỏ: 5.2:1 trên nền trắng, đạt AA (bản DEFAULT chỉ 3.4:1)
					deep: "#8a6733",
				},
				// Tông trạng thái đơn + thông báo (khu tài khoản)
				status: {
					gold: "#b08747",
					amber: "#d9b877",
					blue: "#2f6f9f",
					green: "#1f7a4d",
					muted: "#918f90",
					plum: "#6b5b8a",
					red: "#c0392b",
					"red-soft": "#fdf2f1",
					"green-soft": "#f1f8f4",
				},
				black: "#000000",
				white: "#FFFFFF",
			},
			animation: {
				"spin-circle": "rotateCircle 20s linear infinite",
				"fade-in": "fadeIn 2s linear infinite",
				spin: "spin 2s linear infinite",
			},
			backgroundImage: ({ theme }) => ({
				"linear-1": `linear-gradient(90deg, #181830 -0.01%, #1D1D38 19.26%, #141228 40.12%, #2C223A 75.47%, #231B33 99.98%)`,
				"grad-blue-brand": "linear-gradient(135deg, #2568C4 0%, #1D55A0 50%, #0E3469 100%)",
				"grad-blue-brand-hover": "linear-gradient(135deg, #2E78DF 0%, #1D55A0 55%, #123E7A 100%)",
				"grad-blue-deep": "linear-gradient(145deg, #164484 0%, #0B1F3A 100%)",
				"grad-blue-overlay": "linear-gradient(115deg, rgba(11, 31, 58, 0.88) 0%, rgba(21, 62, 120, 0.68) 55%, rgba(29, 85, 160, 0.35) 100%)",
				"grad-silver-num": "linear-gradient(180deg, #6E7B8B 0%, #A9B4C2 42%, #C3CAD3 72%, #E5E9EF 100%)",
			}),
			backgroundPosition: {
				"pos-100-0": "100% 0%",
			},
			backgroundSize: {
				"0-100": "0 100%",
				"100-100": "100% 100%",
				"200-100": "200% 100%",
			},
			blur: {
				DEFAULT: "12.5px",
			},
			borderRadius: {
				1: "calc(4/1920*100rem) /* 4px */",
				2: "calc(8/1920*100rem) /* 8px */",
				3: "calc(12/1920*100rem) /* 12px */",
				4: "calc(16/1920*100rem) /* 16px */",
				5: "calc(20/1920*100rem) /* 20px */",
				6: "calc(24/1920*100rem) /* 24px */",
				7: "calc(28/1920*100rem) /* 28px */",
				8: "calc(32/1920*100rem) /* 32px */",
				9: "calc(36/1920*100rem) /* 36px */",
				10: "calc(40/1920*100rem) /* 40px */",
				11: "calc(44/1920*100rem) /* 44px */",
				12: "calc(48/1920*100rem) /* 48px */",
				13: "calc(52/1920*100rem) /* 52px */",
				14: "calc(56/1920*100rem) /* 56px */",
				15: "calc(60/1920*100rem) /* 60px */",
				16: "calc(64/1920*100rem) /* 64px */",
				17: "calc(68/1920*100rem) /* 68px */",
				18: "calc(72/1920*100rem) /* 72px */",
				19: "calc(76/1920*100rem) /* 76px */",
				20: "calc(80/1920*100rem) /* 80px */",
			},
			typography: {
				DEFAULT: {
					css: {
						// "--tw-prose-headings": 'theme("colors.primary.2")',
						"--tw-prose-body": "inherit",
						"h1,h2,h3,h4,h5,h6": {
							fontSize: setClamp(18, 20),
							fontWeight: "700",
							lineHeight: 1.3,
							color: "theme('colors.primary.1')",
							// "@media (min-width: theme('screens.xl'))": {
							// 	fontSize: r(20),
							// },
						},
						strong: {
							color: "inherit",
							fontWeight: "700",
						},
						blockquote: {
							color: "#white",
						},
						figcaption: {
							fontSize: r(15),
						},
						fontSize: "inherit",
						lineHeight: "inherit",
						"*": { margin: `${r(20)} 0` },
						"> *:first-child": { marginTop: 0 },
						"> *:last-child": { marginBottom: 0 },
						div: { margin: `${r(20)} 0` },
						margin: 0,
						maxWidth: "unset",
						blockquote: {
							borderInlineStartColor: "theme('colors.primary.1')",
							backgroundColor: "theme('colors.secondary.1')",
							paddingTop: r(12, 16),
							paddingBottom: r(12, 16),
							fontStyle: "normal",
						},
						a: {
							color: "theme('colors.primary.2')",
							textDecoration: "underline",
							"&:hover": {
								color: "#EE0000",
							},
							"&:visited": {
								color: "#551A8B",
							},
						},
						ul: {
							"padding-left": "calc(24/1920*100rem)",
							li: {
								paddingLeft: 0,
								margin: "0 0",
								"&::marker": {
									color: "theme('colors.neutral.950')",
								},
							},
						},
						table: {
							td: {
								border: "thin solid #e8e8e8",
								padding: "0.5rem",
							},
						},
					},
				},
				"white-marker": {
					css: {
						ul: {
							li: {
								"&::marker": {
									color: "#fff",
								},
							},
						},
					},
				},
				"no-space": {
					css: {
						"*": { margin: `0 0` },
						div: { margin: `0 0` },
					},
				},
				"space-y-3": {
					css: {
						"*": { margin: `${r(12)} 0` },
						div: { margin: `${r(12)} 0` },
						"> *:first-child": { marginTop: 0 },
						"> *:last-child": { marginBottom: 0 },
					},
				},
				"space-y-6": {
					css: {
						"*": { margin: `${r(24)} 0` },
						div: { margin: `${r(24)} 0` },
						"> *:first-child": { marginTop: 0 },
						"> *:last-child": { marginBottom: 0 },
					},
				},
			},
			boxShadow: {
				number: "4px 4px 5px rgba(0, 0, 0, 0.15)",
				"dropshadow-light": "4px 4px 32px 16px rgba(0,0,0,0.08)",
				"dropshadow-medium": "4px 4px 8px 4px rgba(0,0,0,0.24)",
				"dropshadow-hard": "8px 8px 16px 8px rgba(0,0,0,0.4)",
			},
			lineClamp: {
				6: "6",
				7: "7",
				8: "8",
				9: "9",
				10: "10",
			},
			lineHeight: {
				1.125: "1.125",
				1.3: "1.3",
				1.33: "1.33",
				1.4: "1.4",
				1.44: "1.44",
			},
			keyframes: {
				bgGradient: {
					"0%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" },
					"100%": { backgroundPosition: "0% 50%" },
				},
				fadeIn: {
					"0%": { opacity: "0" },
					"50%": { opacity: "1" },
					"100%": { opacity: "0" },
				},
				rotateCircle: {
					"0%": { transform: "translate(-50%, -50%) rotate(0)" },
					"100%": {
						transform: "translate(-50%, -50%) rotate(360deg)",
					},
				},
				spin: {
					"0%": { transform: "rotate(0deg)" },
					"100%": { transform: "rotate(360deg)" },
				},
			},
			zIndex: {
				1: "1",
				2: "2",
				3: "3",
				4: "4",
				5: "5",
				6: "6",
				7: "7",
				8: "8",
				9: "9",
				11: "11",
				12: "12",
				100: "100",
				999: "999",
				1000: "1000",
			},
		},
	},
	corePlugins: {
		aspectRatio: true,
	},
	variants: {
		aspectRatio: ["responsive", "hover"],
		lineClamp: ["responsive", "hover"],
	},
	plugins: [
		// Kích hoạt @tailwindcss/typography để class `prose` sinh CSS. Cấu hình
		// `theme.typography` đã có sẵn từ trước nhưng plugin chưa được đăng ký nên
		// `prose` không sinh ra gì. Content do CMS đổ ra không mang class nào, nên
		// `prose` trên wrapper là chỗ duy nhất style được các thẻ bên trong.
		require("@tailwindcss/typography"),
		plugin(function ({ addBase, addComponents, addVariant, matchUtilities, addUtilities, theme }) {
			addBase({});
			addComponents({
				'.title-64': {
					fontWeight: '700',
					fontSize: 'calc(36/1920*100rem)', // 4xl
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: 'calc(40/1920*100rem)', // 5xl
					},
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(48/1920*100rem)', // 6xl
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(64/1920*100rem)', // 64
					},
				},
				'.heading-banner': {
					fontWeight: '700',
					fontSize: 'calc(50/1920*100rem)', // 4xl
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: 'calc(56/1920*100rem)', // 5xl
					},
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(48/1920*100rem)', // 6xl
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(50/1920*100rem)', // 72
					},
				},
				// Project type scale, ranked by usage on the reference site
				// (heading-1 / body-1 = most used). px below xl, rem from xl.
				'.heading-1': {
					fontSize: '20px',
					lineHeight: '1.25',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '24px',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(24/1920*100rem)',
					},
				},
				'.heading-2': {
					fontSize: '40px',
					lineHeight: '1',
					letterSpacing: '0',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '60px',
						letterSpacing: '-0.04em',
					},
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: '70px',
						letterSpacing: '-0.034em',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(80/1920*100rem)',
						letterSpacing: '-0.03em',
					},
				},
				'.heading-3': {
					fontSize: '28px',
					lineHeight: '1.33',
					letterSpacing: '-0.013em',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '36px',
						letterSpacing: '-0.01em',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(36/1920*100rem)',
					},
				},
				'.heading-4': {
					fontSize: '26px',
					lineHeight: '1.33',
					letterSpacing: '-0.014em',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '36px',
						letterSpacing: '-0.01em',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(36/1920*100rem)',
					},
				},
				'.heading-5': {
					fontSize: '18px',
					lineHeight: '1.25',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '24px',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(24/1920*100rem)',
					},
				},
				'.heading-6': {
					fontSize: '36px',
					lineHeight: '1.33',
					letterSpacing: '-0.01em',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(36/1920*100rem)',
					},
				},
				'.body-1': {
					fontSize: '15px',
					lineHeight: '1.5',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '16px',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: setClamp(15, 16),
					},
				},
				'.body-2': {
					fontSize: '11px',
					lineHeight: '1.43',
					fontWeight: '400',
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: setClamp(13, 14),
					},
				},
				'.body-3': {
					fontSize: '14px',
					lineHeight: '1.43',
					fontWeight: '400',
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: setClamp(13, 14),
					},
				},
				'.body-4': {
					fontSize: '40px',
					lineHeight: '1.2',
					letterSpacing: '0',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '60px',
						letterSpacing: '-0.032em',
					},
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: '64px',
						letterSpacing: '-0.03em',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(64/1920*100rem)',
					},
				},
				'.body-36': {
					fontSize: '36px',
					lineHeight: '1.3',
					letterSpacing: '0',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '42px',
						letterSpacing: '-0.032em',
					},
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: '48px',
						letterSpacing: '-0.03em',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(48/1920*100rem)',
					},
				},
				'.body-5': {
					fontSize: '20px',
					lineHeight: '1.2',
					fontWeight: '500',
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: setClamp(16, 20),
					},
				},
				'.body-6': {
					fontSize: '16px',
					lineHeight: '1.56',
					fontWeight: '400',
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: '18px',
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: setClamp(15, 18),
					},
				},
				'.title-48': {
					fontWeight: '600',
					lineHeight: '1.18',
					fontSize: 'calc(36/1920*100rem)', // 4xl
					[`@media (min-width: ${theme('screens.md')})`]: {
						fontSize: 'calc(36/1920*100rem)', // still 4xl
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						fontSize: 'calc(48/1920*100rem)', // 6xl
					},
				},
				'.title-40': {
					fontWeight: '700',
					fontSize: 'calc(36/1920*100rem)', // 4xl
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(40/1920*100rem)', // 5xl
					},
				},
				'.title-32': {
					fontSize: '24px',
					lineHeight: '1.5',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(32/1920*100rem)', // 5xl
					},
				},
				'.title-28': {
					fontSize: '20px',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: `${28 / 19.2}rem`, // rem:text-[28px]
					},
				},
				'.title-24': {
					fontSize: '18px',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'clamp(18px,calc(24/1920*100rem),calc(24/1920*100rem))', // 2xl
					},
				},
				'.title-20': {
					fontSize: '16px',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(20/1920*100rem)', // xl
					},
				},
				'.title-44': {
					fontSize: '32px',
					lineHeight: '1',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'clamp(32px,calc(44/1920*100rem),calc(44/1920*100rem))',
					},
				},
				'.title-250': {
					fontSize: '92px',
					lineHeight: '1',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'calc(250/1920*100rem)',
					},
				},
				// Hero fill type: sized off the viewport, not the root, because below
				// xl the root is a fixed 17px and a rem value stops tracking the width.
				'.title-hero-fill': {
					fontSize: '14.9vw',
					lineHeight: '0.68',
				},
				'.body-14': {
					'font-size': 'calc(14/1920*100rem)',
				},
				'.body-16': {
					'font-size': 'calc(16/1920*100rem)',
				},
				'.body-18': {
					'font-size': 'calc(18/1920*100rem)',
				},
				// Nav / CTA type: uppercase, letterspaced, small. Used across the header.
				'.text-cta': {
					fontSize: 'clamp(11px,calc(12/1920*100rem),calc(12/1920*100rem))',
					letterSpacing: '0.1em',
					textTransform: 'uppercase',
					lineHeight: '1.2',
				},
				'.text-cta-lg': {
					fontSize: '12px',
					letterSpacing: '0.1em',
					textTransform: 'uppercase',
					lineHeight: '1.2',
					[`@media (min-width: ${theme('screens.lg')})`]: {
						fontSize: 'clamp(12px,calc(14/1920*100rem),calc(14/1920*100rem))',
					},
				},
				".absolute-center-y": {
					position: "absolute",
					top: "50%",
					transform: "translateY(-50%)",
				},
				".absolute-center-x": {
					position: "absolute",
					left: "50%",
					transform: "translateX(-50%)",
				},
				".absolute-center": {
					position: "absolute",
					left: "50%",
					top: "50%",
					transform: "translate(-50%, -50%)",
				},
				".gap-base": {
					gap: "calc(15/1920*100rem)",
					[`@media (min-width: ${theme('screens.lg')})`]: {
						gap: "calc(40/1920*100rem)",
					},
				},
				".mb-base": {
					marginBottom: "calc(30/1920*100rem)",
					[`@media (min-width: ${theme('screens.lg')})`]: {
						marginBottom: "calc(40/1920*100rem)",
					},
				},
				".section-py": {
					paddingTop: "calc(40/1920*100rem)",
					paddingBottom: "calc(40/1920*100rem)",
					[`@media (min-width: ${theme('screens.lg')})`]: {
						paddingTop: "calc(60/1920*100rem)",
						paddingBottom: "calc(60/1920*100rem)",
					},
					[`@media (min-width: ${theme('screens.xl')})`]: {
						paddingTop: "calc(80/1920*100rem)",
						paddingBottom: "calc(80/1920*100rem)",
					},
				},
				".transition-all": {
					transition: "all 200ms ease",
				},
				".transition-300": {
					transition: "all .3s ease",
				},
				".transition-500": {
					transition: "all .5s ease",
				},
				".transition-ease-in-quad": {
					transition: "all 200ms cubic-bezier(.55, .085, .68, .53)",
				},
				".transition-ease-in-cubic": {
					transition: "all 200ms cubic-bezier(.550, .055, .675, .19)",
				},
				".transition-ease-in-quart": {
					transition: "all 200ms cubic-bezier(.895, .03, .685, .22)",
				},
				".transition-ease-in-quint": {
					transition: "all 200ms cubic-bezier(.755, .05, .855, .06)",
				},
				".transition-ease-in-expo": {
					transition: "all 200ms cubic-bezier(.95, .05, .795, .035)",
				},
				".transition-ease-in-circ": {
					transition: "all 200ms cubic-bezier(.6, .04, .98, .335)",
				},
				".transition-ease-out-quad": {
					transition: "all 200ms cubic-bezier(.25, .46, .45, .94)",
				},
				".transition-ease-out-cubic": {
					transition: "all 200ms cubic-bezier(.215, .61, .355, 1)",
				},
				".transition-ease-out-quart": {
					transition: "all 200ms cubic-bezier(.165, .84, .44, 1)",
				},
				".transition-ease-out-quint": {
					transition: "all 200ms cubic-bezier(.23, 1, .32, 1)",
				},
				".transition-ease-out-expo": {
					transition: "all 200ms cubic-bezier(.19, 1, .22, 1)",
				},
				".transition-ease-out-circ": {
					transition: "all 200ms cubic-bezier(.075, .82, .165, 1)",
				},
				".transition-ease-in-out-quad": {
					transition: "all 200ms cubic-bezier(.455, .03, .515, .955)",
				},
				".transition-ease-in-out-cubic": {
					transition: "all 200ms cubic-bezier(.645, .045, .355, 1)",
				},
				".transition-ease-in-out-quart": {
					transition: "all 200ms cubic-bezier(.77, 0, .175, 1)",
				},
				".transition-ease-in-out-quint": {
					transition: "all 200ms cubic-bezier(.86, 0, .07, 1)",
				},
				".transition-ease-in-out-expo": {
					transition: "all 200ms cubic-bezier(1, 0, 0, 1)",
				},
				".transition-ease-in-out-circ": {
					transition: "all 200ms cubic-bezier(.785, .135, .15, .86)",
				},
				".flex-center": {
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				},
				".flex-between": {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
				},
				".overflow-overlay": {
					overflowY: "overlay",
				},
				".absolute-full": {
					position: "absolute",
					top: "0",
					left: "0",
					width: "100%",
					height: "100%",
				},
				".filter-white": {
					filter: "brightness(0) invert(1)",
					transition: "all .3s ease",
				},
			});
			matchUtilities(
				{
					sq: (value) => ({
						height: value,
						width: value,
					}),
				},
				{ values: theme("spacing") }
			);
			const newUtilities = {
				".horizontal-tb": {
					writingMode: "horizontal-tb",
				},
				".vertical-rl": {
					writingMode: "vertical-rl",
				},
				".vertical-lr": {
					writingMode: "vertical-lr",
				},
				".text-last-center": {
					"text-align-last": "center",
				},
			};
			addUtilities(newUtilities);
			addVariant("optional", "&:optional");
			addVariant("hocus", ["&:hover", "&:focus"]);
			addVariant("supports-grid", "@supports (display: grid)");
		}),
		plugin(({ addVariant, e }) => {
			addVariant("rem", ({ container, separator }) => {
				const rootFontSize = 19.2; // This is your HTML root font-size
				container.walkRules((rule) => {
					rule.selector = `.${e(`rem${separator}`)}${rule.selector.slice(1)}`;
					rule.walkDecls((decl) => {
						if (decl.value.includes("px")) {
							// Convert the pixel number to rem
							const value = decl.value.replace(/(\d*\.?\d+)px/g, (match, p1) => `${p1 / rootFontSize}rem`);
							decl.value = value;
						}
					});
				});
			});
		}),
		plugin(({ addVariant, e }) => {
			addVariant("clampRem", ({ container, separator }) => {
				const rootFontSize = 19.2; // This is your HTML root font-size
				container.walkRules((rule) => {
					rule.selector = `.${e(`clampRem${separator}`)}${rule.selector.slice(1)}`;
					rule.walkDecls((decl) => {
						const ratioValues = decl.value.split(" ");
						if (ratioValues.length === 2) {
							const num1 = parseInt(ratioValues[0]);
							const num2 = parseInt(ratioValues[1]);
							if (!isNaN(num1) && !isNaN(num2) && num2 !== 0) {
								const valRem = num2 / rootFontSize;
								const maxRem = valRem;
								const value = `clamp(${num1}px, ${valRem}rem, ${maxRem}rem)`;
								decl.value = value;
							}
						} else {
							const valRem = 40 / rootFontSize;
							const maxRem = valRem;
							const num1 = parseInt(ratioValues[0]);
							const value = `clamp(${num1}px, ${valRem}rem, ${maxRem}rem)`;
							decl.value = value;
						}
					});
				});
			});
		}),
		plugin(({ addVariant, e }) => {
			addVariant("ratio", ({ container, separator }) => {
				container.walkRules((rule) => {
					rule.selector = `.${e(`ratio${separator}`)}${rule.selector.slice(1)}`;
					rule.walkDecls((decl) => {
						const ratioValues = decl.value.split(" ");
						if (ratioValues.length === 2) {
							const num1 = parseInt(ratioValues[0]);
							const num2 = parseInt(ratioValues[1]);
							if (!isNaN(num1) && !isNaN(num2) && num2 !== 0) {
								const percentage = `${(num1 / num2) * 100}%`;
								decl.value = `${percentage}`;
							}
						}
					});
				});
			});
		}),
		plugin(function ({ addUtilities, theme }) {
			const breakpoints = ['sm', 'md', 'lg', 'xl'];
			const columns = 12;

			// Generate column utilities for autocomplete
			const columnUtilities = {};

			// Base columns (col-1 through col-12)
			for (let i = 1; i <= columns; i++) {
				columnUtilities[`.col-${i}`] = {};
			}

			// Responsive columns
			breakpoints.forEach(bp => {
				for (let i = 1; i <= columns; i++) {
					columnUtilities[`.col-${bp}-${i}`] = {};
				}
				columnUtilities[`.col-${bp}-auto`] = {};
			});

			// Add row and helper classes
			columnUtilities['.row'] = {};
			columnUtilities['.col-auto'] = {};

			addUtilities(columnUtilities);
		}),
	],
};
