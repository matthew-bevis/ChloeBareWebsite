'use client'

import { Box, Typography, Grid, Container } from '@mui/material';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';
import BioText from './bio_text';
import Timeline from '../_components/timeline';
import { useYogaTheme } from '../_components/theme-provider';

const Home: React.FC = () => {
    const { colors, theme } = useYogaTheme();

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] as const }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: colors.gradient.primary,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: theme === 'light' 
                        ? 'url(/static/images/flower-8625039.png)' 
                        : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'top center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed',
                    opacity: theme === 'light' ? 0.08 : 0,
                    zIndex: 0,
                },
                '&::after': theme === 'dark' ? {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 30% 30%, ${colors.primary}15 0%, transparent 50%), 
                                radial-gradient(circle at 70% 70%, ${colors.secondary}15 0%, transparent 50%)`,
                    zIndex: 0,
                } : {}
            }}
        >
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Grid container sx={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', pt: 8, pb: 4 }}>
                    {/* Name Section */}
                    <motion.div {...fadeInUp}>
                        <Grid size={{ xs: 12 }} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 4 }}>
                            <Typography
                                variant="h1"
                                sx={{
                                    color: colors.primary,
                                    fontSize: { xs: '2.5rem', sm: '3rem', md: '3rem', lg: '4rem' },
                                    fontWeight: 300,
                                    letterSpacing: '0.02em',
                                    textAlign: 'center',
                                    textShadow: `0 4px 20px ${colors.primary}30`,
                                }}
                            >
                                CHLOE BARE
                            </Typography>
                        </Grid>
                    </motion.div>

                    {/* Headshot Section */}
                    <motion.div 
                        {...fadeInUp}
                        transition={{ ...fadeInUp.transition, delay: 0.3 }}
                    >
                        <Grid size={{ xs: 12 }} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 6 }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'inline-block',
                                    borderRadius: '50%',
                                    background: colors.gradient.accent,
                                    padding: '8px',
                                    boxShadow: `0 25px 50px ${colors.primary}30`,
                                    width: { xs: '300px', sm: '350px', md: '400px', lg: '450px' },
                                    height: { xs: '300px', sm: '350px', md: '400px', lg: '450px' },
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: -15,
                                        left: -15,
                                        right: -15,
                                        bottom: -15,
                                        borderRadius: '50%',
                                        background: `linear-gradient(135deg, ${colors.primary}25, ${colors.secondary}25)`,
                                        zIndex: -1,
                                        animation: 'pulse 4s ease-in-out infinite',
                                    },
                                    '&::after': {
                                        content: '""',
                                        position: 'absolute',
                                        top: '50%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        width: '110%',
                                        height: '110%',
                                        borderRadius: '50%',
                                        background: `conic-gradient(from 0deg, ${colors.primary}40, ${colors.secondary}40, ${colors.accent}40, ${colors.primary}40)`,
                                        zIndex: -2,
                                        animation: 'rotate 20s linear infinite',
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        overflow: 'hidden',
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '50%',
                                        background: colors.surface,
                                    }}
                                >
                                    <Image 
                                        src="/static/images/Headshot_A.jpg" 
                                        alt="Chloe Bare Headshot" 
                                        fill
                                        style={{
                                            objectFit: 'cover',
                                        }}
                                        priority
                                    />
                                </Box>
                            </Box>
                        </Grid>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.div 
                        {...fadeInUp}
                        transition={{ ...fadeInUp.transition, delay: 0.6 }}
                    >
                        <Grid size={{ xs: 12 }} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 8 }}>
                            <Typography
                                variant="h4"
                                sx={{
                                    color: colors.primary,
                                    fontWeight: 300,
                                    textAlign: 'center',
                                    fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' },
                                    lineHeight: 1.6,
                                }}
                            >
                                GRADUATE STUDENT • NON-PROFIT PROFESSIONAL • YOGA TEACHER
                            </Typography>
                        </Grid>
                    </motion.div>
                </Grid>
            </Container>

            <BioText />
            <Timeline />

            <style jsx global>{`
                @keyframes pulse {
                    0%, 100% { opacity: 0.6; transform: scale(1); }
                    50% { opacity: 0.9; transform: scale(1.05); }
                }
                @keyframes rotate {
                    from { transform: translate(-50%, -50%) rotate(0deg); }
                    to { transform: translate(-50%, -50%) rotate(360deg); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
            `}</style>
        </Box>
    );
}
    export default Home;