'use client'

import React from 'react';
import { Grid, Box, Typography, Card, CardContent, Container } from '@mui/material';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useYogaTheme } from '../_components/theme-provider';

const About: React.FC = () => {
    const { colors, theme } = useYogaTheme();

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.2
            }
        }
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
                    opacity: theme === 'light' ? 0.1 : 0,
                    zIndex: 0,
                },
                '&::after': theme === 'dark' ? {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 20% 20%, ${colors.primary}15 0%, transparent 50%), 
                                radial-gradient(circle at 80% 80%, ${colors.secondary}15 0%, transparent 50%),
                                radial-gradient(circle at 40% 60%, ${colors.accent}10 0%, transparent 50%)`,
                    zIndex: 0,
                } : {}
            }}
        >
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, mt: 10}}>
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={stagger}
                >
                    {/* Hero Section with Image */}
                    <Grid container spacing={4} sx={{ pt: 8, pb: 4 }}>
                        <Grid size={{xs: 12, md: 5}}>
                            <motion.div variants={fadeInUp}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        mb: 4
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            width: { xs: '280px', sm: '320px', md: '350px' },
                                            height: { xs: '280px', sm: '320px', md: '350px' },
                                            borderRadius: '50%',
                                            background: colors.gradient.accent,
                                            padding: '8px',
                                            boxShadow: `0 20px 60px ${colors.primary}30`,
                                            '&::before': {
                                                content: '""',
                                                position: 'absolute',
                                                top: -20,
                                                left: -20,
                                                right: -20,
                                                bottom: -20,
                                                borderRadius: '50%',
                                                background: `linear-gradient(135deg, ${colors.primary}20, ${colors.secondary}20)`,
                                                zIndex: -1,
                                                animation: 'pulse 3s ease-in-out infinite',
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                borderRadius: '50%',
                                                overflow: 'hidden',
                                                position: 'relative',
                                            }}
                                        >
                                            <Image 
                                                src="/static/images/Website_Icon.png" 
                                                alt="Chloe Bare" 
                                                fill
                                                style={{ objectFit: 'cover' }}
                                                priority
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </motion.div>
                        </Grid>
                        
                        <Grid size={{ xs: 12, md: 7 }}>
                            <motion.div variants={fadeInUp}>
                                <Box sx={{ textAlign: { xs: 'center', md: 'left' }, pt: { md: 4 } }}>
                                    <Typography
                                        variant="h1"
                                        sx={{
                                            background: colors.gradient.accent,
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            fontWeight: 300,
                                            mb: 2,
                                            fontSize: { xs: '2.5rem', md: '3.5rem' }
                                        }}
                                    >
                                        About Me
                                    </Typography>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            color: colors.text.secondary,
                                            fontWeight: 300,
                                            mb: 3,
                                            fontSize: { xs: '1.2rem', md: '1.5rem' }
                                        }}
                                    >
                                        Social Services Professional • Yoga Teacher • Community Advocate
                                    </Typography>
                                </Box>
                            </motion.div>
                        </Grid>
                    </Grid>

                    {/* Content Cards */}
                    <Grid container spacing={4} sx={{ pb: 8 }}>
                        {[
                            {
                                title: "Professional Journey",
                                content: "Hello! I'm Chloe Bare, a dedicated Social Services Professional with a passion for making a positive impact in the lives of individuals and communities. With a background in social work and extensive experience in various social service settings, I am committed to advocating for vulnerable populations and providing support to those in need."
                            },
                            {
                                title: "Community Impact", 
                                content: "Throughout my career, I have worked with diverse groups, including children, families, and individuals facing challenges such as homelessness, mental health issues, and substance abuse. My approach is centered on empathy, respect, and empowerment, ensuring that each person I work with feels heard and valued."
                            },
                            {
                                title: "Education & Growth",
                                content: "I hold a Bachelor's degree in Social Work and am continuously seeking opportunities for professional development to enhance my skills and knowledge in the field. My goal is to contribute to the well-being of communities by implementing effective programs and services that address social issues and promote social justice."
                            },
                            {
                                title: "Connect With Me",
                                content: "Thank you for taking the time to learn more about me. I look forward to connecting with like-minded professionals and exploring opportunities to collaborate in making a difference. Together, we can create meaningful change that honors both data-driven insights and lived experiences. Feel free to reach out to me through the Connect page with any questions, or if you would like a copy of my resume!"
                            }
                        ].map((section, index) => (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <motion.div variants={fadeInUp}>
                                    <Card
                                        sx={{
                                            background: `linear-gradient(135deg, ${colors.surface}E6 0%, ${colors.surfaceAlt}CC 100%)`,
                                            backdropFilter: 'blur(20px)',
                                            border: `1px solid ${colors.primary}20`,
                                            borderRadius: 4,
                                            boxShadow: `0 8px 32px ${colors.primary}15`,
                                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                            '&:hover': {
                                                transform: 'translateY(-8px)',
                                                boxShadow: `0 16px 48px ${colors.primary}25`,
                                                border: `1px solid ${colors.primary}40`,
                                            }
                                        }}
                                    >
                                        <CardContent sx={{ p: 4 }}>
                                            <Typography
                                                variant="h5"
                                                sx={{
                                                    color: colors.primary,
                                                    fontWeight: 500,
                                                    mb: 2,
                                                    fontSize: '1.3rem'
                                                }}
                                            >
                                                {section.title}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    color: colors.text.primary,
                                                    lineHeight: 1.8,
                                                    fontSize: '1rem'
                                                }}
                                            >
                                                {section.content}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </motion.div>
            </Container>

            {/* Decorative Elements */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '10%',
                    right: '-5%',
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${colors.primary}15 0%, transparent 70%)`,
                    zIndex: 0,
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '20%',
                    left: '-5%',
                    width: 300,
                    height: 300,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${colors.secondary}15 0%, transparent 70%)`,
                    zIndex: 0,
                }}
            />
            
            <style jsx global>{`
                @keyframes pulse {
                    0%, 100% { opacity: 0.6; transform: scale(1); }
                    50% { opacity: 0.8; transform: scale(1.05); }
                }
            `}</style>
        </Box>
    );
};

export default About;