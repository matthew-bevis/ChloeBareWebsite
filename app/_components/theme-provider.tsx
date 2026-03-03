'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { createTheme, ThemeProvider as MUIThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'

// Yoga-inspired color palette
const colors = {
  light: {
    primary: '#8B4A6B', // Deep rose (root chakra inspired)
    secondary: '#C4A484', // Warm beige (earth element)
    accent: '#A67C52', // Golden brown (grounding)
    background: '#FDF8F5', // Off-white (purity, clarity)
    surface: '#F5F0EC', // Light cream
    surfaceAlt: '#E8DDD4', // Slightly darker cream
    text: {
      primary: '#2D2D2D', // Dark charcoal
      secondary: '#5A5A5A', // Medium gray
      light: '#8B4A6B' // Rose for accents
    },
    gradient: {
      primary: 'linear-gradient(135deg, #FDF8F5 0%, #F5F0EC 50%, #E8DDD4 100%)',
      accent: 'linear-gradient(135deg, #8B4A6B 0%, #A67C52 100%)',
      warm: 'radial-gradient(circle, #F5F0EC 80%, #C4A484 100%)'
    }
  },
  dark: {
    primary: '#D4A5C2', // Light rose (softer for dark mode)
    secondary: '#8B7355', // Muted gold
    accent: '#B8956A', // Warm gold
    background: '#1A1A1A', // Deep charcoal
    surface: '#2D2D2D', // Dark gray
    surfaceAlt: '#3D3D3D', // Medium dark gray
    text: {
      primary: '#F5F0EC', // Light cream
      secondary: '#C4A484', // Warm beige
      light: '#D4A5C2' // Light rose for accents
    },
    gradient: {
      primary: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #3D3D3D 100%)',
      accent: 'linear-gradient(135deg, #D4A5C2 0%, #B8956A 100%)',
      warm: 'radial-gradient(circle, #2D2D2D 80%, #8B7355 100%)'
    }
  }
}

// Create MUI themes
const createMUITheme = (mode: 'light' | 'dark') => {
  const palette = colors[mode]
  
  return createTheme({
    palette: {
      mode,
      primary: {
        main: palette.primary,
        light: mode === 'light' ? '#A67C8E' : '#E2B8D0',
        dark: mode === 'light' ? '#6D3854' : '#B8956A',
      },
      secondary: {
        main: palette.secondary,
        light: mode === 'light' ? '#D4B69E' : '#A68A6A',
        dark: mode === 'light' ? '#8B7355' : '#6D5C43',
      },
      background: {
        default: palette.background,
        paper: palette.surface,
      },
      text: {
        primary: palette.text.primary,
        secondary: palette.text.secondary,
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 300,
        letterSpacing: '0.02em',
        lineHeight: 1.2,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 300,
        letterSpacing: '0.02em',
        lineHeight: 1.3,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 400,
        letterSpacing: '0.01em',
        lineHeight: 1.3,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 400,
        letterSpacing: '0.01em',
        lineHeight: 1.4,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.7,
        letterSpacing: '0.01em',
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.6,
        letterSpacing: '0.01em',
      }
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: '24px',
            padding: '10px 24px',
            fontSize: '0.95rem',
            fontWeight: 500,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
            }
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
            }
          }
        }
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            '&.yoga-heading': {
              background: palette.gradient.accent,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }
          }
        }
      }
    }
  })
}

const ThemeContext = createContext<{
  theme: 'light' | 'dark'
  colors: typeof colors.light
  toggleTheme: () => void
} | null>(null)

export const useYogaTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useYogaTheme must be used within YogaThemeProvider')
  }
  return context
}

export function YogaThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
      <ThemeContent>{children}</ThemeContent>
    </NextThemesProvider>
  )
}

function ThemeContent({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light')
  const muiTheme = createMUITheme(currentTheme)

  const toggleTheme = () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light'
    setCurrentTheme(newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const contextValue = {
    theme: currentTheme,
    colors: colors[currentTheme],
    toggleTheme,
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      <MUIThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  )
}