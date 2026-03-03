import { Box, Typography, Grid } from '@mui/material';
import Image from 'next/image';
import React from 'react';


const Home1: React.FC = () => {
    return (
        <Box sx={{ 
            minHeight: '100vh',
            width: '100vw',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Top section with images and welcome message - responsive layout */}
            <Box sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: { xs: 2, md: 0 },
                px: { xs: 2, md: '5vw' },
                pt: { xs: 1, md: 2 },
                pb: { xs: 2, md: 3 },
                minHeight: { xs: 'auto', md: '60vh' },
                maxWidth: '100vw'
            }}>
                {/* Website Icon - Left side */}
                <Box sx={{
                    order: { xs: 1, md: 0 },
                    display: 'flex',
                    justifyContent: { xs: 'center', md: 'flex-start' },
                    alignItems: 'center',
                    flex: { md: '0 0 auto' },
                    mx: { md: '-4vw' }
                }}>
                    <Box sx={{
                        width: { xs: 250, sm: 300, md: 450, lg: 550 },
                        height: { xs: 250, sm: 300, md: 450, lg: 550 },
                        position: 'relative',
                        maxWidth: '100%'
                    }}>
                        <Image 
                            src="/static/images/Website_Icon.png" 
                            alt="Website Icon" 
                            fill
                            style={{ objectFit: 'contain' }}
                            priority
                        />
                    </Box>
                </Box>

                {/* Centered Welcome Title */}
                <Box sx={{
                    order: { xs: 2, md: 1 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: { md: '1 1 auto' },
                    mx: { md: 2 }
                }}>
                    <Typography variant="h2" sx={{
                        fontWeight: 700,
                        color: '#2c3e50',
                        fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem', lg: '3.2rem' },
                        textAlign: 'center',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                        lineHeight: 1.2,
                        wordBreak: 'break-word',
                        px: { xs: 1, sm: 2 }
                    }}>
                        Welcome to My Portfolio
                    </Typography>
                </Box>

                {/* Headshot with border - Right side */}
                <Box sx={{
                    order: { xs: 3, md: 2 },
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flex: { md: '0 0 auto' }
                }}>
                    <Box sx={{
                        position: 'relative',
                        display: 'inline-block',
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        padding: '8px',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 6px 20px rgba(0, 0, 0, 0.1)',
                        width: { xs: 200, sm: 250, md: 280, lg: 320 },
                        height: { xs: 200, sm: 250, md: 280, lg: 320 },
                        maxWidth: '100%',
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            borderRadius: '20px',
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
                            pointerEvents: 'none'
                        }
                    }}>
                        <Box sx={{
                            borderRadius: '15px',
                            overflow: 'hidden',
                            position: 'relative',
                            width: '100%',
                            height: '100%'
                        }}>
                            <Image 
                                src="/static/images/Headshot_A.jpg" 
                                alt="Chloe Bare Headshot" 
                                fill
                                style={{
                                    objectFit: 'cover',
                                    borderRadius: '15px'
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Summary section below images */}
            <Box sx={{
                px: { xs: 3, sm: 6, md: 10 },
                pb: { xs: 4, sm: 6, md: 8 },
                pt: { xs: 1, sm: 2, md: 3 }
            }}>
                <Box sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(10px) saturate(150%)',
                    WebkitBackdropFilter: 'blur(10px) saturate(150%)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
                    p: { xs: 4, sm: 5, md: 6 },
                    position: 'relative',
                    overflow: 'hidden',
                    maxWidth: '1200px',
                    mx: 'auto',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '50%',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                        borderRadius: '20px 20px 0 0',
                        pointerEvents: 'none'
                    }
                }}>
                    <Typography variant="body1" sx={{
                        lineHeight: 1.8,
                        color: '#2c3e50',
                        fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
                        textAlign: 'justify',
                        position: 'relative',
                        zIndex: 1,
                        '& p': {
                            mb: 2
                        }
                    }}>
                        <Box component="p">
                            Hello! I&apos;m Chloe Bare, a passionate developer with expertise in modern web technologies. 
                            I specialize in creating beautiful, responsive applications using React, Next.js, and TypeScript.
                        </Box>
                        
                        <Box component="p">
                            My journey in software development has led me through various exciting projects, from building 
                            enterprise-level applications to crafting elegant user interfaces. I believe in writing clean, 
                            maintainable code that not only functions well but also tells a story.
                        </Box>
                        
                        <Box component="p">
                            When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, 
                            or sharing knowledge with the developer community. I&apos;m always eager to take on new challenges and 
                            collaborate with like-minded professionals.
                        </Box>
                        
                        <Box component="p">
                            This portfolio showcases some of my favorite projects and demonstrates my skills across various 
                            domains. Feel free to explore my work and don&apos;t hesitate to reach out if you&apos;d like to connect 
                            or discuss potential opportunities.
                        </Box>
                        
                        <Box component="p">
                            I&apos;m particularly interested in frontend development, user experience design, and the intersection 
                            of technology and creativity. My goal is to create applications that not only meet technical 
                            requirements but also provide delightful user experiences.
                        </Box>
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default Home1;
