'use client'

import { Typography, Box } from '@mui/material'
import React from 'react';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { useYogaTheme } from './theme-provider';

const Footer: React.FC = () => {
    const { colors } = useYogaTheme();
    
    return (
        <Box component="footer"
                sx={{ 
                    display: 'flex',
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    position: 'relative',
                    minHeight: '10vh',
                    flexGrow: 1,
                    flexShrink: 0,
                    mt: 0,
                    py: 3, 
                    px: 4,
                    borderTop: `1px solid ${colors.primary}30`,
                    background: colors.surface,
                    width: '100vw',
                    maxWidth: '100vw',
                    boxSizing: 'border-box',
                    backdropFilter: 'blur(10px)',
                    boxShadow: `0 -4px 20px ${colors.primary}10`
                    }}>
            <Box>
                <LinkedInIcon 
                    sx={{ 
                        fontSize: 40, 
                        color: colors.primary,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            color: colors.accent,
                            transform: 'scale(1.1)'
                        }
                    }} 
                    onClick={() => window.open('https://www.linkedin.com/in/chloe-bare-9a9506195/', '_blank')}
                />
                <EmailIcon 
                    sx={{ 
                        fontSize: 40, 
                        color: colors.secondary,
                        cursor: 'pointer',
                        ml: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            color: colors.accent,
                            transform: 'scale(1.1)'
                        }
                    }} 
                    onClick={() => window.location.href = 'mailto:chloealexis1197@gmail.com'}
                />
            </Box>
            <Box>
                <Typography variant="body2" sx={{ color: colors.text.secondary }}>
                    © {new Date().getFullYear()} Chloe Bare. All rights reserved.
                </Typography>
            </Box>
        </Box>
    );
}
export default Footer;