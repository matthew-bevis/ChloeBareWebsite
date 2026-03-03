'use client'

import { IconButton, Tooltip } from '@mui/material'
import { Brightness4, Brightness7, Spa } from '@mui/icons-material'
import { useYogaTheme } from './theme-provider'
import { motion } from 'framer-motion'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useYogaTheme()

  return (
    <Tooltip title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton
        onClick={toggleTheme}
        sx={{
          borderRadius: '50%',
          background: (theme) => theme.palette.background.paper,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: (theme) => `2px solid ${theme.palette.primary.main}`,
          '&:hover': {
            background: (theme) => theme.palette.primary.light,
            transform: 'scale(1.05)',
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        <motion.div
          initial={{ rotate: 0, scale: 1 }}
          animate={{ 
            rotate: theme === 'light' ? 0 : 180,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 0.5,
            ease: "easeInOut"
          }}
        >
          {theme === 'light' ? (
            <Brightness4 sx={{ color: 'primary.main' }} />
          ) : (
            <Brightness7 sx={{ color: 'primary.main' }} />
          )}
        </motion.div>
      </IconButton>
    </Tooltip>
  )
}

// Yoga-inspired floating theme toggle (alternative design)
export function YogaThemeToggle() {
  const { theme, toggleTheme } = useYogaTheme()

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
      }}
    >
      <IconButton
        onClick={toggleTheme}
        sx={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          color: 'white',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
          border: '3px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          '&:hover': {
            background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.2)',
          },
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <motion.div
          animate={{ 
            rotate: theme === 'light' ? 0 : 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 0.6,
            ease: "easeInOut"
          }}
        >
          <Spa sx={{ fontSize: 28 }} />
        </motion.div>
      </IconButton>
    </motion.div>
  )
}