'use client'

import React from 'react';
import { Grid, Box, Typography, Card, CardContent, Container, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { useYogaTheme } from '../_components/theme-provider';
import Link from 'next/link';

const Projects: React.FC = () => {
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

    // Sample projects data - you can replace this with your actual projects
    const projects = [
        {
            id: 1,
            title: "The Past, Present, and Future of Tampa Heights",
            description: "An in-depth urban planning analysis examining Tampa Heights as a case study of urban transformation, from its founding as a streetcar suburb in the 1880s through periods of decline and recent revitalization.",
            technologies: ["Urban Planning", "Historical Research", "Community Analysis"],
            status: "Completed",
            year: "2026",
            link: "/projects/tampa-heights"
        },
    ];

    return (
        <Box
            component={motion.div}
            initial="initial"
            animate="animate"
            variants={stagger}
            sx={{
                minHeight: '100vh',
                background: colors.gradient.primary,
                position: 'relative',
                overflow: 'hidden',
                paddingTop: { xs: 12, sm: 14, md: 16 },
                paddingBottom: { xs: 8, sm: 10, md: 12 },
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
                    background: `radial-gradient(circle at 30% 20%, ${colors.primary}15 0%, transparent 60%), 
                                 radial-gradient(circle at 70% 80%, ${colors.secondary}15 0%, transparent 60%)`,
                    zIndex: 0,
                } : {}
            }}
        >
            <Container 
                maxWidth="lg" 
                sx={{ 
                    position: 'relative', 
                    zIndex: 2,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}
            >
                {/* Header Section */}
                <Box
                    component={motion.div}
                    variants={fadeInUp}
                    sx={{
                        textAlign: 'center',
                        mb: { xs: 6, sm: 8, md: 10 }
                    }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
                            fontWeight: 700,
                            color: colors.text.primary,
                            textShadow: theme === 'dark'
                                ? '0 2px 12px rgba(0, 0, 0, 0.45)'
                                : '0 2px 10px rgba(255, 255, 255, 0.35)',
                            mb: 3,
                            lineHeight: 1.1
                        }}
                    >
                        My Projects
                    </Typography>
                    <Typography
                        variant="h6"
                        sx={{
                            color: colors.text.secondary,
                            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
                            maxWidth: '600px',
                            mx: 'auto',
                            lineHeight: 1.6
                        }}
                    >
                        Explore the impactful social services projects and initiatives I&apos;ve led and contributed to.
                    </Typography>
                </Box>

                {/* Projects Grid */}
                <Grid container spacing={{ xs: 3, sm: 4, md: 5 }} justifyContent="center">
                    {projects.map((project) => {
                        const CardComponent = (
                            <Card
                                component={motion.div}
                                variants={fadeInUp}
                                sx={{
                                    height: '100%',
                                    background: `linear-gradient(135deg, ${colors.surface}E6 0%, ${colors.surface}CC 100%)`,
                                    backdropFilter: 'blur(20px) saturate(180%)',
                                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                                    border: `1px solid ${colors.primary}30`,
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    cursor: project.link ? 'pointer' : 'default',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '50%',
                                        background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.primary}10 50%, transparent 100%)`,
                                        borderRadius: '24px 24px 0 0',
                                        pointerEvents: 'none'
                                    },
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: `0 20px 40px ${colors.primary}30, 0 0 0 1px ${colors.primary}40`
                                    }
                                }}
                            >
                                <CardContent sx={{ p: { xs: 3, sm: 4 }, position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                        <Chip
                                            label={project.status}
                                            size="small"
                                            sx={{
                                                backgroundColor: project.status === 'Ongoing' ? `${colors.secondary}30` : `${colors.primary}30`,
                                                color: project.status === 'Ongoing' ? colors.secondary : colors.primary,
                                                fontWeight: 600,
                                                border: `1px solid ${project.status === 'Ongoing' ? colors.secondary : colors.primary}40`
                                            }}
                                        />
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: colors.text.secondary,
                                                fontWeight: 500
                                            }}
                                        >
                                            {project.year}
                                        </Typography>
                                    </Box>
                                    
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            color: colors.text.primary,
                                            fontWeight: 600,
                                            mb: 2,
                                            fontSize: { xs: '1.25rem', sm: '1.5rem' }
                                        }}
                                    >
                                        {project.title}
                                    </Typography>
                                    
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: colors.text.secondary,
                                            lineHeight: 1.6,
                                            mb: 3,
                                            flex: 1
                                        }}
                                    >
                                        {project.description}
                                    </Typography>
                                    
                                    <Box sx={{ mt: 'auto' }}>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: colors.text.secondary,
                                                fontWeight: 600,
                                                mb: 1,
                                                display: 'block'
                                            }}
                                        >
                                            Skills & Areas
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                            {project.technologies.map((tech, techIndex) => (
                                                <Chip
                                                    key={techIndex}
                                                    label={tech}
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{
                                                        fontSize: '0.75rem',
                                                        height: '24px',
                                                        borderColor: `${colors.primary}40`,
                                                        color: colors.text.secondary,
                                                        '&:hover': {
                                                            backgroundColor: `${colors.primary}20`,
                                                            borderColor: colors.primary
                                                        }
                                                    }}
                                                />
                                            ))}
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        );

                        return (
                            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={project.id}>
                                {project.link ? (
                                    <Link href={project.link} style={{ textDecoration: 'none' }}>
                                        {CardComponent}
                                    </Link>
                                ) : CardComponent}
                            </Grid>
                        );
                    })}
                </Grid>

                {/* Call to Action */}
                <Box
                    component={motion.div}
                    variants={fadeInUp}
                    sx={{
                        textAlign: 'center',
                        mt: { xs: 8, sm: 10, md: 12 }
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            color: colors.text.secondary,
                            mb: 3,
                            fontSize: { xs: '1rem', sm: '1.1rem' }
                        }}
                    >
                        Interested in collaborating on social impact projects?
                    </Typography>
                    <Link href="/connect" style={{ textDecoration: 'none' }}>
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                px: { xs: 3, sm: 4 },
                                py: { xs: 1.5, sm: 2 },
                                background: colors.gradient.primary,
                                borderRadius: '50px',
                                border: `1px solid ${colors.primary}40`,
                                color: colors.text.primary,
                                fontWeight: 600,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: `0 10px 20px ${colors.primary}30`
                                }
                            }}
                        >
                            Get In Touch
                        </Box>
                    </Link>
                </Box>
            </Container>
        </Box>
    );
};

export default Projects;