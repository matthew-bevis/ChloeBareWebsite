'use client'

import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import { motion } from 'framer-motion';
import { useYogaTheme } from '../_components/theme-provider';

const bioText = 
"I am a lifelong Floridian and current student in the Master of Urban and Regional Planning program at the University of South Florida.  \
My professional experience is in the non-profit sector, where I have served our homeless neighbors through direct service, program \
supervision, and database technical assistance. \
\nAlongside my professional and academic work, I am a 200-hour Registered Yoga Teacher.  Yoga has been both a personal anchor and an \
embodiment practice that informs how I move through the world.  In my teaching, I emphasize accesible alignment, thoughtful sequencing, \
and intuitive movement, grounded in the belief that yoga is for everyone. \
\nThreading this all together is a passion for quity empowerment, and person-centered growth.  I strive to bridge data and lived experience, \
using a holistic approach to support meaningful system-level change. \
";

const BioText: React.FC = () => {
    const { colors } = useYogaTheme();

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: [0.6, -0.05, 0.01, 0.99] as const }
    };

    return (
        <Box
            sx={{
                position: 'relative',
                width: '100%',
                py: 8,
                px: 4,
                background: colors.surface,
                overflow: 'hidden',                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 30% 20%, ${colors.primary}08 0%, transparent 60%), radial-gradient(circle at 70% 80%, ${colors.secondary}06 0%, transparent 60%)`,
                    zIndex: 0,
                }            }}
        >
            <Grid container justifyContent="center" sx={{ position: 'relative', zIndex: 1 }}>
                <Grid size={{ xs: 12, sm: 10, md: 8, lg: 6 }}>
                    <motion.div {...fadeInUp}>
                        <Box
                            sx={{
                                background: `linear-gradient(135deg, ${colors.surface}F0 0%, ${colors.surfaceAlt}E0 100%)`,
                                backdropFilter: 'blur(15px)',
                                borderRadius: 4,
                                border: `2px solid ${colors.primary}50`,
                                boxShadow: `0 20px 60px ${colors.primary}20`,
                                p: 6,
                                mx: 2,
                                position: 'relative',
                                overflow: 'hidden',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: -2,
                                    left: -2,
                                    right: -2,
                                    bottom: -2,
                                    background: colors.gradient.accent,
                                    borderRadius: 4,
                                    zIndex: -1,
                                    opacity: 0.15,
                                },
                            }}
                        >
                            <Typography 
                                variant="body1" 
                                sx={{
                                    whiteSpace: 'pre-wrap', 
                                    textAlign: 'center',
                                    color: colors.text.primary,
                                    lineHeight: 2,
                                    fontSize: { xs: '1.1rem', sm: '1.15rem', md: '1.2rem' },
                                    fontWeight: 400,
                                    letterSpacing: '0.02em',
                                    '& br': {
                                        display: 'block',
                                        content: '""',
                                        marginTop: '1em',
                                    }
                                }}
                            >
                                {bioText}
                            </Typography>
                        </Box>
                    </motion.div>
                </Grid>
            </Grid>
            
            {/* Decorative elements */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '10%',
                    left: '5%',
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${colors.accent}15 0%, transparent 70%)`,
                    zIndex: 0,
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '15%',
                    right: '8%',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${colors.secondary}15 0%, transparent 70%)`,
                    zIndex: 0,
                }}
            />
        </Box>
    )
};
export default BioText;