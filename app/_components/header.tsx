'use client';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { usePathname } from "next/dist/client/components/navigation";
import { useState, useEffect } from "react";
import { useYogaTheme } from './theme-provider';


const Header: React.FC = () => {    
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const { colors, theme } = useYogaTheme();

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsScrolled(scrollTop > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Projects', href: '/projects' },
        { label: 'Connect', href: '/connect' }
    ];

    return (
        <Box sx={{
            position: 'fixed',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            width: { xs: '70%', sm: '50%', md: '40%', lg: '30%', xl: '25%' },
            maxWidth: '600px',
            minWidth: '320px',
            borderRadius: '50px',
            zIndex: 1100,
            overflow: 'hidden'
        }}>
            <AppBar position="static" sx={{
                backgroundColor: isScrolled ? `${colors.surface}CC` : 'transparent',
                backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
                WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
                borderRadius: '50px',
                border: isScrolled ? `1px solid ${colors.primary}30` : 'none',
                boxShadow: isScrolled ? `0 8px 32px ${colors.primary}20, inset 0 1px 0 ${colors.primary}20` : 'none',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                overflow: 'hidden',
                '&::before': {
                    content: isScrolled ? '""' : 'none',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                    borderRadius: '50px 50px 0 0',
                    pointerEvents: 'none'
                }
            }}>
            <Toolbar sx={{
                minHeight: { xs: '42px', sm: '48px', md: '56px' },
                px: { xs: 2, sm: 3, md: 4 },
                py: { xs: 1, sm: 0.5, md: 0.25 },
                justifyContent: 'center',
                position: 'relative',
                zIndex: 10,
                backgroundColor: 'transparent'
            }}>
                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    width: '100%',
                    gap: { xs: 1, sm: 2, md: 3 }
                }}>
                    {navItems.map((item) => (
                        <Link 
                            key={item.label}
                            href={item.href} 
                            style={{ 
                                textDecoration: 'none',
                                flex: 1,
                                display: 'flex',
                                justifyContent: 'center'
                            }}
                        >
                            <Box
                                sx={{
                                    height: { xs: '32px', sm: '36px', md: '40px' },
                                    backgroundColor: pathname === item.href ? `${colors.primary}30` : 'transparent',
                                    backdropFilter: pathname === item.href ? 'blur(12px) saturate(150%)' : 'none',
                                    WebkitBackdropFilter: pathname === item.href ? 'blur(12px) saturate(150%)' : 'none',
                                    borderRadius: '8px',
                                    border: pathname === item.href ? `1px solid ${colors.primary}40` : '1px solid transparent',
                                    boxShadow: pathname === item.href ? `0 4px 16px ${colors.primary}20, inset 0 1px 0 ${colors.primary}30` : 'none',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    px: { xs: 1, sm: 1.5, md: 2 },
                                    minWidth: 'fit-content',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': pathname === item.href ? {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '50%',
                                        background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.primary}10 50%, transparent 100%)`,
                                        borderRadius: '8px 8px 0 0',
                                        pointerEvents: 'none'
                                    } : {},
                                    '&:hover': {
                                        backgroundColor: `${colors.secondary}20`,
                                        backdropFilter: 'blur(8px) saturate(130%)',
                                        WebkitBackdropFilter: 'blur(8px) saturate(130%)',
                                        border: `1px solid ${colors.secondary}30`,
                                        boxShadow: `0 2px 8px ${colors.primary}15`
                                    }
                                }}
                            >
                                <Typography 
                                    variant="body1"
                                    sx={{
                                        color: pathname === item.href ? colors.primary : colors.text.secondary,
                                        fontSize: { xs: '12px', sm: '14px', md: '16px' },
                                        fontWeight: pathname === item.href ? 600 : 400,
                                        transition: 'all 0.2s ease',
                                        whiteSpace: 'nowrap',
                                        '&:hover': {
                                            color: colors.primary,
                                            fontWeight: 600
                                        }
                                    }}
                                >
                                    {item.label}
                                </Typography>
                            </Box>
                        </Link>
                    ))}
                </Box>
            </Toolbar>
        </AppBar>
        </Box>
    );
}

export default Header;
