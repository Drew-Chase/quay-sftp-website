import { heroui } from "@heroui/react";

/**
 * quay — tailwind config
 * Mirrors the tokens defined in website/styles.css so utility classes and
 * the existing CSS-variable system stay in lock-step.
 *
 * All colors live in HSL so React Native / RN-style consumers and any
 * library that runs values through color2k can parse them.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
    content:  [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme:    {
        // ---- fonts -----------------------------------------------------
        fontFamily: {
            sans:  ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
            serif: ["'Instrument Serif'", "'Iowan Old Style'", "Georgia", "serif"],
            mono:  ["'Geist Mono'", "ui-monospace", "'JetBrains Mono'", "monospace"],
        },

        extend: {
            // ---- colors ------------------------------------------------
            // Supporting roles for the hand-written CSS. HeroUI's
            // `primary` / `secondary` / `background` come from the plugin
            // block below.
            colors: {
                ink: {
                    DEFAULT: "hsl(240, 8%, 14%)",
                    2:       "hsl(240, 6%, 28%)",
                    muted:   "hsl(240, 5%, 50%)",
                },
                surface: {
                    DEFAULT: "hsl(240, 6%, 99%)",
                    sunken:  "hsl(240, 8%, 96%)",
                    base:    "hsl(240, 10%, 98%)",
                },
                line: {
                    DEFAULT: "hsl(240, 8%, 89%)",
                    strong:  "hsl(240, 8%, 80%)",
                },
                accent: {
                    DEFAULT: "hsl(212, 48%, 38%)",
                    deep:    "hsl(212, 52%, 32%)",
                    soft:    "hsl(212, 30%, 92%)",
                },
                pro: {
                    DEFAULT: "hsl(36, 60%, 48%)",
                    soft:    "hsl(36, 65%, 93%)",
                    chip:    "hsl(36, 70%, 70%)",
                },
                // Semantic helpers used across mock UI (live dot, diff rows)
                signal: {
                    ok:    "hsl(150, 50%, 48%)",
                    warn:  "hsl(20, 55%, 58%)",
                    error: "hsl(15, 60%, 38%)",
                },
                diff: {
                    addBg:   "hsl(140, 50%, 92%)",
                    addInk:  "hsl(150, 55%, 28%)",
                    delBg:   "hsl(15, 60%, 93%)",
                    delInk:  "hsl(15, 60%, 38%)",
                },
            },

            // ---- type sizes/leading ------------------------------------
            // Keyed to call-sites in index.html so utilities hit pixel
            // parity with the hand-written CSS.
            fontSize: {
                "mono-xs":  ["10.5px", { lineHeight: "1.5",   letterSpacing: "0.08em" }],
                "mono-sm":  ["11px",   { lineHeight: "1.5",   letterSpacing: "0.06em" }],
                "mono-md":  ["12.5px", { lineHeight: "1.7" }],
                "display":  ["88px",   { lineHeight: "1.04",  letterSpacing: "-0.02em" }],
                "h-xl":     ["64px",   { lineHeight: "1.08",  letterSpacing: "-0.02em" }],
                "h-lg":     ["44px",   { lineHeight: "1.1",   letterSpacing: "-0.015em" }],
                "h-md":     ["32px",   { lineHeight: "1.15",  letterSpacing: "-0.01em" }],
                "lede":     ["19px",   { lineHeight: "1.45" }],
            },
            letterSpacing: {
                eyebrow: "0.08em",
                wider2:  "0.06em",
                tight2:  "-0.02em",
            },

            // ---- radius / spacing scale --------------------------------
            borderRadius: {
                sm: "6px",
                md: "10px",
                lg: "16px",
            },

            // ---- elevation ---------------------------------------------
            boxShadow: {
                "card-sm": "0 1px 0 hsl(240, 10%, 18% / 0.04)",
                "card-md": "0 1px 2px hsl(240, 10%, 18% / 0.04), 0 8px 24px hsl(240, 10%, 18% / 0.05)",
                "focus":   "0 0 0 3px hsl(212, 48%, 38% / 0.18)",
            },

            // ---- layout ------------------------------------------------
            maxWidth: {
                wrap:          "1180px",
                "wrap-narrow": "880px",
            },
            spacing: {
                "section":    "96px",
                "section-sm": "64px",
                "topbar":     "56px",
            },

            // ---- motion ------------------------------------------------
            transitionTimingFunction: {
                quay: "cubic-bezier(0.22, 0.61, 0.36, 1)",
            },
            transitionDuration: {
                120: "120ms",
            },
            keyframes: {
                blink: {
                    "50%": { opacity: "0" },
                },
            },
            animation: {
                "caret-blink": "blink 1.1s steps(1) infinite",
            },

            // ---- backdrop blur for the sticky top bar ------------------
            backdropBlur: {
                topbar: "8px",
            },
            backdropSaturate: {
                topbar: "140%",
            },
        },
    },

    plugins: [
        heroui({
            // Tokens mirror styles.css :root so HeroUI components render
            // in the same palette as the hand-written CSS.
            themes: {
                light: {
                    colors: {
                        background: "hsl(240, 10%, 98%)",   // --bg
                        foreground: "hsl(240, 8%, 14%)",    // --ink

                        primary: {
                            DEFAULT:    "hsl(212, 48%, 38%)",   // --accent
                            foreground: "hsl(240, 6%, 99%)",
                        },
                        secondary: {
                            DEFAULT:    "hsl(240, 8%, 14%)",    // --ink
                            foreground: "hsl(240, 10%, 98%)",
                        },
                        focus:   "hsl(212, 48%, 38%)",
                        divider: "hsl(240, 8%, 89%)",            // --line

                        // Surface scale — surface → progressively sunken
                        content1: "hsl(240, 6%, 99%)",           // --surface
                        content2: "hsl(240, 8%, 96%)",           // --bg-sunken
                        content3: "hsl(240, 8%, 93%)",
                        content4: "hsl(240, 8%, 89%)",           // --line

                        // Neutral / default ramp (cool grey, hue 240)
                        default: {
                            DEFAULT:    "hsl(240, 8%, 89%)",
                            foreground: "hsl(240, 8%, 14%)",
                            50:  "hsl(240, 10%, 98%)",
                            100: "hsl(240, 8%, 96%)",
                            200: "hsl(240, 8%, 93%)",
                            300: "hsl(240, 8%, 89%)",
                            400: "hsl(240, 8%, 80%)",
                            500: "hsl(240, 5%, 50%)",
                            600: "hsl(240, 5%, 40%)",
                            700: "hsl(240, 6%, 28%)",
                            800: "hsl(240, 7%, 20%)",
                            900: "hsl(240, 8%, 14%)",
                        },

                        success: {
                            DEFAULT:    "hsl(150, 50%, 42%)",
                            foreground: "hsl(240, 10%, 98%)",
                        },
                        warning: {
                            DEFAULT:    "hsl(36, 70%, 55%)",
                            foreground: "hsl(240, 8%, 14%)",
                        },
                        danger: {
                            DEFAULT:    "hsl(15, 65%, 48%)",
                            foreground: "hsl(240, 10%, 98%)",
                        },
                    },
                },
                dark: {
                    colors: {
                        background: "hsl(240, 8%, 12%)",
                        foreground: "hsl(240, 8%, 96%)",

                        primary: {
                            DEFAULT:    "hsl(212, 55%, 65%)",   // brightened accent on dark
                            foreground: "hsl(240, 10%, 10%)",
                        },
                        secondary: {
                            DEFAULT:    "hsl(240, 6%, 92%)",
                            foreground: "hsl(240, 10%, 10%)",
                        },
                        focus:   "hsl(212, 55%, 65%)",
                        divider: "hsl(240, 8%, 22%)",

                        content1: "hsl(240, 8%, 16%)",
                        content2: "hsl(240, 8%, 20%)",
                        content3: "hsl(240, 8%, 24%)",
                        content4: "hsl(240, 8%, 28%)",

                        default: {
                            DEFAULT:    "hsl(240, 8%, 28%)",
                            foreground: "hsl(240, 8%, 96%)",
                            50:  "hsl(240, 8%, 12%)",
                            100: "hsl(240, 8%, 16%)",
                            200: "hsl(240, 8%, 20%)",
                            300: "hsl(240, 8%, 24%)",
                            400: "hsl(240, 6%, 32%)",
                            500: "hsl(240, 5%, 50%)",
                            600: "hsl(240, 5%, 65%)",
                            700: "hsl(240, 8%, 80%)",
                            800: "hsl(240, 8%, 88%)",
                            900: "hsl(240, 8%, 96%)",
                        },

                        success: {
                            DEFAULT:    "hsl(150, 55%, 58%)",
                            foreground: "hsl(240, 10%, 10%)",
                        },
                        warning: {
                            DEFAULT:    "hsl(36, 75%, 65%)",
                            foreground: "hsl(240, 10%, 10%)",
                        },
                        danger: {
                            DEFAULT:    "hsl(15, 70%, 62%)",
                            foreground: "hsl(240, 10%, 10%)",
                        },
                    },
                },
            },
        }),
    ],
};
