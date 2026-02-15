/**
 * Temas de color disponibles para cada materia.
 * Cada tema define colores para modo claro y oscuro.
 */
export const COLOR_THEMES = {
  zinc: {
    label: 'Zinc',
    preview: '#71717a',
    light: {},
    dark: {},
  },
  blue: {
    label: 'Azul',
    preview: '#3b82f6',
    light: {
      '--primary': 'oklch(0.488 0.212 264)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.488 0.212 264)',
    },
    dark: {
      '--primary': 'oklch(0.693 0.174 264)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.693 0.174 264)',
    },
  },
  emerald: {
    label: 'Esmeralda',
    preview: '#10b981',
    light: {
      '--primary': 'oklch(0.508 0.16 162)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.508 0.16 162)',
    },
    dark: {
      '--primary': 'oklch(0.696 0.17 162)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.696 0.17 162)',
    },
  },
  violet: {
    label: 'Violeta',
    preview: '#8b5cf6',
    light: {
      '--primary': 'oklch(0.49 0.22 292)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.49 0.22 292)',
    },
    dark: {
      '--primary': 'oklch(0.68 0.19 292)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.68 0.19 292)',
    },
  },
  orange: {
    label: 'Naranja',
    preview: '#f97316',
    light: {
      '--primary': 'oklch(0.58 0.19 55)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.58 0.19 55)',
    },
    dark: {
      '--primary': 'oklch(0.72 0.17 55)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.72 0.17 55)',
    },
  },
  rose: {
    label: 'Rosa',
    preview: '#f43f5e',
    light: {
      '--primary': 'oklch(0.52 0.22 15)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.52 0.22 15)',
    },
    dark: {
      '--primary': 'oklch(0.68 0.19 15)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.68 0.19 15)',
    },
  },
  teal: {
    label: 'Teal',
    preview: '#14b8a6',
    light: {
      '--primary': 'oklch(0.50 0.14 195)',
      '--primary-foreground': 'oklch(0.985 0 0)',
      '--ring': 'oklch(0.50 0.14 195)',
    },
    dark: {
      '--primary': 'oklch(0.68 0.14 195)',
      '--primary-foreground': 'oklch(0.15 0 0)',
      '--ring': 'oklch(0.68 0.14 195)',
    },
  },
}

/**
 * Retorna las CSS custom properties para un tema dado y el modo actual.
 */
export function getThemeVars(themeId, isDark) {
  const theme = COLOR_THEMES[themeId]
  if (!theme) return {}
  return isDark ? theme.dark : theme.light
}
