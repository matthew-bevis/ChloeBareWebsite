'use client'

import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { useYogaTheme } from '../_components/theme-provider';
import { School, Work, SelfImprovement, FavoriteBorder } from '@mui/icons-material';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'education' | 'work' | 'yoga' | 'volunteer';
}

const timelineData: TimelineItem[] = [
  {
    year: '2026-Present',
    title: 'Master of Urban and Regional Planning',
    description: 'University of South Florida - Current student focusing on community development and social equity.',
    icon: <School />,
    category: 'education'
  },
  {
    year: '2020-Present',
    title: 'Non-Profit Sector Professional',
    description: 'Direct service, program supervision, and database technical assistance for homeless neighbors.',
    icon: <Work />,
    category: 'work'
  },
  {
    year: '2023',
    title: '200-Hour Registered Yoga Teacher',
    description: 'Certified yoga instructor emphasizing accessible alignment, thoughtful sequencing, and intuitive movement.',
    icon: <SelfImprovement />,
    category: 'yoga'
  },
  {
    year: '2019-Present',
    title: 'Community Advocate',
    description: 'Bridging data and lived experience using a holistic approach to support meaningful system-level change.',
    icon: <FavoriteBorder />,
    category: 'volunteer'
  },
  {
    year: '2020',
    title: 'Bachelor of Social Work',
    description: 'Foundation in social work principles, advocating for vulnerable populations and social justice.',
    icon: <School />,
    category: 'education'
  }
];

const Timeline: React.FC = () => {
  const { colors } = useYogaTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99] as const
      }
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'education': return colors.primary;
      case 'work': return colors.secondary;
      case 'yoga': return colors.accent;
      case 'volunteer': return colors.text.light;
      default: return colors.primary;
    }
  };

  return (
    <Box
      sx={{
        py: 10,
        background: `linear-gradient(180deg, ${colors.background} 0%, ${colors.surface} 100%)`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 25% 25%, ${colors.primary}08 0%, transparent 50%), 
                      radial-gradient(circle at 75% 75%, ${colors.secondary}08 0%, transparent 50%)`,
          zIndex: 0,
        }
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {/* Timeline Header */}
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                color: colors.primary,
                fontWeight: 300,
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' }
              }}
            >
              Journey & Milestones
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: colors.text.secondary,
                maxWidth: 600,
                mx: 'auto',
                fontSize: '1.1rem',
                lineHeight: 1.6
              }}
            >
              A path of growth, learning, and service - connecting education, professional experience, and personal practice.
            </Typography>
          </Box>

          {/* Timeline Items */}
          <Box sx={{ position: 'relative' }}>
            {/* Central Timeline Line */}
            <Box
              sx={{
                position: 'absolute',
                left: { xs: '30px', md: '50%' },
                top: 0,
                bottom: 0,
                width: 4,
                background: `linear-gradient(180deg, ${colors.primary}60 0%, ${colors.secondary}60 50%, ${colors.accent}60 100%)`,
                borderRadius: 2,
                transform: { md: 'translateX(-2px)' },
                zIndex: 0,
              }}
            />

            {timelineData.map((item, index) => {
              const isLeft = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  style={{ marginBottom: '3rem' }}
                >
                  <Box sx={{ position: 'relative', width: '100%' }}>
                    {/* Desktop Layout */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifyContent: 'center' }}>
                      {/* Left Side Content */}
                      <Box sx={{ 
                        width: '45%', 
                        display: 'flex', 
                        justifyContent: 'flex-end',
                        pr: 3
                      }}>
                        {isLeft && (
                          <Box
                            sx={{
                              background: `linear-gradient(135deg, ${colors.surface}F5 0%, ${colors.surfaceAlt}E8 100%)`,
                              backdropFilter: 'blur(20px)',
                              borderRadius: 3,
                              border: `2px solid ${getCategoryColor(item.category)}30`,
                              p: 4,
                              boxShadow: `0 10px 30px ${getCategoryColor(item.category)}15`,
                              position: 'relative',
                              zIndex: 10,
                              width: '100%',
                              maxWidth: '350px',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: `0 20px 40px ${getCategoryColor(item.category)}25`,
                              }
                            }}
                          >
                            {/* Card Content */}
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <Box
                                sx={{
                                  mr: 2,
                                  p: 1.5,
                                  borderRadius: '50%',
                                  background: `${getCategoryColor(item.category)}20`,
                                  color: getCategoryColor(item.category),
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  minWidth: 48,
                                  minHeight: 48
                                }}
                              >
                                {item.icon}
                              </Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: getCategoryColor(item.category),
                                  fontWeight: 600,
                                  fontSize: '0.95rem',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                {item.year}
                              </Typography>
                            </Box>
                            
                            <Typography
                              variant="h5"
                              sx={{
                                color: colors.text.primary,
                                fontWeight: 500,
                                mb: 2,
                                fontSize: '1.25rem',
                                lineHeight: 1.3
                              }}
                            >
                              {item.title}
                            </Typography>
                            
                            <Typography
                              variant="body1"
                              sx={{
                                color: colors.text.secondary,
                                lineHeight: 1.7,
                                fontSize: '1rem'
                              }}
                            >
                              {item.description}
                            </Typography>
                          </Box>
                        )}
                      </Box>

                      {/* Center Timeline Point */}
                      <Box sx={{ width: '10%', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                        <Box
                          sx={{
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            background: getCategoryColor(item.category),
                            border: `3px solid ${colors.surface}`,
                            boxShadow: `0 0 0 3px ${getCategoryColor(item.category)}40`,
                            zIndex: 3,
                            animation: 'pulse-point 3s ease-in-out infinite',
                          }}
                        />
                      </Box>

                      {/* Right Side Content */}
                      <Box sx={{ 
                        width: '45%', 
                        display: 'flex', 
                        justifyContent: 'flex-start',
                        pl: 3
                      }}>
                        {!isLeft && (
                          <Box
                            sx={{
                              background: `linear-gradient(135deg, ${colors.surface}F5 0%, ${colors.surfaceAlt}E8 100%)`,
                              backdropFilter: 'blur(20px)',
                              borderRadius: 3,
                              border: `2px solid ${getCategoryColor(item.category)}30`,
                              p: 4,
                              boxShadow: `0 10px 30px ${getCategoryColor(item.category)}15`,
                              position: 'relative',
                              zIndex: 10,
                              width: '100%',
                              maxWidth: '350px',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: `0 20px 40px ${getCategoryColor(item.category)}25`,
                              }
                            }}
                          >
                            {/* Card Content */}
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <Box
                                sx={{
                                  mr: 2,
                                  p: 1.5,
                                  borderRadius: '50%',
                                  background: `${getCategoryColor(item.category)}20`,
                                  color: getCategoryColor(item.category),
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  minWidth: 48,
                                  minHeight: 48
                                }}
                              >
                                {item.icon}
                              </Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: getCategoryColor(item.category),
                                  fontWeight: 600,
                                  fontSize: '0.95rem',
                                  letterSpacing: '0.05em'
                                }}
                              >
                                {item.year}
                              </Typography>
                            </Box>
                            
                            <Typography
                              variant="h5"
                              sx={{
                                color: colors.text.primary,
                                fontWeight: 500,
                                mb: 2,
                                fontSize: '1.25rem',
                                lineHeight: 1.3
                              }}
                            >
                              {item.title}
                            </Typography>
                            
                            <Typography
                              variant="body1"
                              sx={{
                                color: colors.text.secondary,
                                lineHeight: 1.7,
                                fontSize: '1rem'
                              }}
                            >
                              {item.description}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </Box>

                    {/* Mobile Layout */}
                    <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', ml: 8, position: 'relative' }}>
                      <Box
                        sx={{
                          position: 'absolute',
                          left: '-40px',
                          top: '24px',
                          width: 16,
                          height: 16,
                          borderRadius: '50%',
                          background: getCategoryColor(item.category),
                          border: `3px solid ${colors.surface}`,
                          boxShadow: `0 0 0 3px ${getCategoryColor(item.category)}40`,
                          zIndex: 3,
                          animation: 'pulse-point 3s ease-in-out infinite',
                        }}
                      />
                      <Box
                        sx={{
                          background: `linear-gradient(135deg, ${colors.surface}F5 0%, ${colors.surfaceAlt}E8 100%)`,
                          backdropFilter: 'blur(20px)',
                          borderRadius: 3,
                          border: `2px solid ${getCategoryColor(item.category)}30`,
                          p: 4,
                          boxShadow: `0 10px 30px ${getCategoryColor(item.category)}15`,
                          width: '100%',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Box
                            sx={{
                              mr: 2,
                              p: 1.5,
                              borderRadius: '50%',
                              background: `${getCategoryColor(item.category)}20`,
                              color: getCategoryColor(item.category),
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              minWidth: 48,
                              minHeight: 48
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Typography
                            variant="h6"
                            sx={{
                              color: getCategoryColor(item.category),
                              fontWeight: 600,
                              fontSize: '0.95rem',
                              letterSpacing: '0.05em'
                            }}
                          >
                            {item.year}
                          </Typography>
                        </Box>
                        
                        <Typography
                          variant="h5"
                          sx={{
                            color: colors.text.primary,
                            fontWeight: 500,
                            mb: 2,
                            fontSize: '1.25rem',
                            lineHeight: 1.3
                          }}
                        >
                          {item.title}
                        </Typography>
                        
                        <Typography
                          variant="body1"
                          sx={{
                            color: colors.text.secondary,
                            lineHeight: 1.7,
                            fontSize: '1rem'
                          }}
                        >
                          {item.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </motion.div>
              );
            })}
          </Box>
        </motion.div>
      </Container>

      <style jsx global>{`
        @keyframes pulse-point {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.8; 
          }
          50% { 
            transform: scale(1.2); 
            opacity: 1; 
          }
        }
      `}</style>
    </Box>
  );
};

export default Timeline;