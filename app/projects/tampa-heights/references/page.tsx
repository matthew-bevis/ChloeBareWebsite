'use client'

import React from 'react';
import { 
    Box, 
    Typography, 
    Container, 
    Card, 
    CardContent, 
    Button,
    Chip
} from '@mui/material';
import { motion } from 'framer-motion';
import { useYogaTheme } from '../../../_components/theme-provider';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const TampaHeightsReferences: React.FC = () => {
    const { colors, theme } = useYogaTheme();

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    const references = [
        "Armature Works At The Heights. (2026). In. Visit Tampa Bay.",
        "Austin, J. J. (2018). Policing the Riverfront: Urban Revanchism as Sustainability ProQuest Dissertations & Theses].",
        "Avni, N., & Teschner, N. a. (2019). Urban Waterfronts: Contemporary Streams of Planning Conflicts. Journal of planning literature, 34(4), 408-420. https://doi.org/10.1177/0885412219850891",
        "Brothers, B. (1900). Copy of two images of people standing near streetcars in Tampa Heights : Tampa, Fla. In. Tampa-Hillsborough County Public Library.",
        "Brothers, B. (1921). A Chalifaux residence, 205 East Frances Avenue : Tampa, Fla. In. Tampa-Hillsborough County Public Library.",
        "Brothers, B. (1925). Streetcar and automobile traffic on Nebraska Avenue (4000 block) at intersection of Buffalo Avenue (800-900 blocks) : Tampa, Fla. In. Tampa-Hillsborough County Public Library.",
        "Brothers, B. (1953). Streetcar tracks being torn up on 21st Street near Columbus Drive : Tampa, Fla. In. Tampa-Hillsborough County Public Library.",
        "Dunn, H. (1910). Seventh Avenue, Tampa Heights, Tampa. In: S.H. Kress & Co.",
        "Fischel, W. A. (2004). An Economic History of Zoning and a Cure for its Exclusionary Effects. Urban studies (Edinburgh, Scotland), 41(2), 317-340. https://doi.org/10.1080/0042098032000165271",
        "Gordon, D. L. A. (1996). Planning, Design and Managing Change in Urban Waterfront Redevelopment. Town planning review, 67(3), 261-290. https://doi.org/10.3828/tpr.67.3.h7583x668821028u",
        "Grove, M. A. (2024). “Urban Renewal” Surrounding Florida Solar Plants: A Study on Low-Carbon Gentrification ProQuest Dissertations & Theses].",
        "Heights Riverfront CRA. (02/24/2026).  https://www.tampa.gov/cras/tampa-heights-riverfront",
        "History - Early Settlers.  https://www.tampaheights.org/history",
        "Jose Patino, G. (2008). Things Are Looking Up For Heights Of Tampa. McClatchy - Tribune Business News.",
        "Kane, M. (2018). Tampa's Trolleys: Innovation, Demise, and Rediscovery.",
        "Kerstein, R. (1997). From Annexation to Urban Renewal: Urban Development in Tampa during the 1950s and 1960s.",
        "Lang, R. E., & Sohmer, R. R. (2000). Legacy of the Housing Act of 1949: The Past, Present, and Future of Federal Housing and Urban Policy. Housing policy debate, 11(2), 291-298. https://doi.org/10.1080/10511482.2000.9521369",
        "Leonard, M. C. (2018). Tampa Heights: Tampa's First Residential Suburb.",
        "Long, D. (1971). The Making of Modern Tampa: A City of the New South, 1885-1911. The Florida historical quarterly, 49(4), 333-345.",
        "Peterson, J. A. (1979). The Impact of Sanitary Reform upon American Urban Planning, 1840–1890. Journal of social history, 13(1), 83-103. https://doi.org/10.1353/jsh/13.1.83",
        "Ricci, J. M. (1979). The Bungalow: A History of the Most Predominant Style of Tampa Bay.",
        "Scheib, S. L. (2012). The Streetcar Swindle. Reason, 44(5), 36.",
        "Scott, W. (2017). Streetcar Suburbs, Mortgage Finance, and the Depression of the 1890s ProQuest Dissertations & Theses].",
        "Staff, T. (2017). Tampa Heights project gets $21.5 million in funding. In. Tampa Bay Times.",
        "Tampa, C. o. (2003, 7/8/2014). Tampa Heights Neighborhood Plan. City Planning. https://www.tampa.gov/document/tampa-heights-neighborhood-plan-16621",
        "Tampa Heights Neighborhood Map & Boundaries. In. Tampa.Gov: Department of Neighborhood Services, Neighborhood & Community Relations Division.",
        "Tampa Heights Riverfront History. (10/01/2023).  https://www.tampa.gov/CRAs/tampa-heights/history",
        "Whitacre, A. R. (2024). Navigating Change: Youth Civic Engagement at Tampa Heights Junior Civic Association ProQuest Dissertations & Theses]."
    ];

    return (
        <Box
            component={motion.div}
            initial="initial"
            animate="animate"
            sx={{
                minHeight: '100vh',
                background: `linear-gradient(135deg, ${colors.primary}08 0%, ${colors.secondary}08 100%)`,
                position: 'relative',
                paddingTop: { xs: 8, sm: 10, md: 12 },
                paddingBottom: { xs: 8, sm: 10, md: 12 },
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
                    zIndex: 0,
                }
            }}
        >
            <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Back Button */}
                <Box
                    component={motion.div}
                    variants={fadeInUp}
                    sx={{ mb: 6 }}
                >
                    <Link href="/projects/tampa-heights" style={{ textDecoration: 'none' }}>
                        <Button
                            startIcon={<ArrowBackIcon />}
                            sx={{
                                color: colors.text.secondary,
                                '&:hover': {
                                    backgroundColor: `${colors.primary}20`,
                                    color: colors.primary
                                }
                            }}
                        >
                            Back to Research Paper
                        </Button>
                    </Link>
                </Box>

                {/* References Content */}
                <Card
                    component={motion.div}
                    variants={fadeInUp}
                    sx={{
                        background: `linear-gradient(135deg, ${colors.surface}F8 0%, ${colors.surface}F0 100%)`,
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        border: `1px solid ${colors.primary}20`,
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: `0 8px 32px ${colors.primary}15`
                    }}
                >
                    <CardContent sx={{ p: { xs: 6, sm: 8, md: 10 } }}>
                        {/* Header */}
                        <Box sx={{ textAlign: 'center', mb: 8 }}>
                            <Chip
                                label="Bibliography"
                                sx={{
                                    mb: 3,
                                    backgroundColor: `${colors.primary}20`,
                                    color: colors.primary,
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    height: '32px'
                                }}
                            />
                            
                            <Typography
                                variant="h3"
                                sx={{
                                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                                    fontWeight: 600,
                                    background: colors.gradient.primary,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    mb: 2,
                                    lineHeight: 1.2,
                                    fontFamily: '"Times New Roman", serif'
                                }}
                            >
                                References
                            </Typography>
                            
                            <Typography
                                variant="h6"
                                sx={{
                                    color: colors.text.secondary,
                                    fontSize: { xs: '1rem', sm: '1.1rem' },
                                    fontStyle: 'italic',
                                    fontFamily: '"Times New Roman", serif'
                                }}
                            >
                                The Past, Present, and Future of Tampa Heights
                            </Typography>
                        </Box>

                        {/* Reference List */}
                        <Box>
                            {references.map((reference, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        mb: 3,
                                        pb: 2,
                                        borderBottom: index !== references.length - 1 ? `1px solid ${colors.primary}10` : 'none'
                                    }}
                                >
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: colors.text.secondary,
                                            lineHeight: 1.6,
                                            fontSize: '0.95rem',
                                            fontFamily: '"Times New Roman", serif',
                                            textIndent: '-2em',
                                            paddingLeft: '2em',
                                            textAlign: 'justify'
                                        }}
                                    >
                                        {reference}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </CardContent>
                </Card>

                {/* Navigation */}
                <Box
                    component={motion.div}
                    variants={fadeInUp}
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 8,
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: { xs: 3, sm: 0 }
                    }}
                >
                    <Link href="/projects/tampa-heights" style={{ textDecoration: 'none' }}>
                        <Button
                            variant="outlined"
                            sx={{
                                borderColor: colors.primary,
                                color: colors.primary,
                                px: 4,
                                py: 1.5,
                                borderRadius: '8px',
                                fontWeight: 600,
                                '&:hover': {
                                    backgroundColor: `${colors.primary}20`,
                                    borderColor: colors.primary
                                }
                            }}
                        >
                            Back to Research Paper
                        </Button>
                    </Link>

                    <Link href="/projects" style={{ textDecoration: 'none' }}>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: colors.primary,
                                color: 'white',
                                px: 4,
                                py: 1.5,
                                borderRadius: '8px',
                                fontWeight: 600,
                                '&:hover': {
                                    backgroundColor: colors.secondary
                                }
                            }}
                        >
                            All Projects
                        </Button>
                    </Link>
                </Box>
            </Container>
        </Box>
    );
};

export default TampaHeightsReferences;