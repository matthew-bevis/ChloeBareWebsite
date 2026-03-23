'use client'

import React, { useState } from 'react';
import { Typography, Button, Box, TextField, Snackbar, Alert } from '@mui/material'
import { useYogaTheme } from '../_components/theme-provider'

const Connect: React.FC = () => {
    const { colors } = useYogaTheme();
    const [formData, setFormData] = useState({
        name: '',
        email:'',
        subject:'',
        message:'',
    });

    const [toast, setToast] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const showToast = (message: string, severity: 'success' | 'error') => {
        setToast({ open: true, message, severity });
    };

    const handleCloseToast = () => {
        setToast({ ...toast, open: false });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validate required fields
        if (!formData.name.trim()) {
            showToast('Please enter your name', 'error');
            return;
        }
        
        if (!formData.email.trim()) {
            showToast('Please enter your email address', 'error');
            return;
        }
        
        if (!formData.subject.trim()) {
            showToast('Please enter a subject', 'error');
            return;
        }
        
        if (!formData.message.trim()) {
            showToast('Please enter a message', 'error');
            return;
        }

        // Validate email format
        if (!validateEmail(formData.email)) {
            showToast('Message could not be sent: invalid email.', 'error');
            return;
        }

        try {
            // Send email via API
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                }),
            });

            const result = await response.json();

            if (response.ok) {
                // Success - show toast and reset form
                showToast('Message sent!', 'success');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                // API returned an error
                if (result.error === 'Invalid email format') {
                    showToast('Message could not be sent: invalid email.', 'error');
                } else {
                    showToast(`Message could not be sent: ${result.error || 'server error'}.`, 'error');
                }
            }
            
        } catch (error) {
            console.error('Failed to send email:', error);
            showToast('Message could not be sent: server error.', 'error');
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', xl: 'row' }, gap: { xs: 2, sm: 3, md: 4, lg: 24, xl: 36 }, width: '100vw', height: '100%', maxWidth: '100vw', margin: 0, justifyContent: 'center', alignItems: 'center', mt: 20}}>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', boxSizing: 'border-box' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Typography variant="h5" align="center">
                        Have questions, want to connect, or would like a copy of my resume?
                    </Typography>
                    <Typography variant='h6' align='center'>
                        Send me an email!
                    </Typography>
                </Box>
            </Box>
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', boxSizing: 'border-box', width: {xs: '60vw', sm: '60vw', md: '60vw', lg: '40vw', xl: '40vw'}, backgroundColor: colors.surface, p:4, borderRadius: 3}}>
                <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 2 }}>
                    <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    required
                />
                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                    required
                />
                <TextField
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    fullWidth
                    required
                />
                <TextField
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    multiline
                    rows={4}
                    fullWidth
                    required
                />
                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                    <Button type="submit" variant="contained" sx={{width: '100%', height: '5vh', backgroundColor: colors.primary}}>
                        Send Message
                    </Button>
                </form>
                </Box>
            </Box>
            
            <Snackbar 
                open={toast.open} 
                autoHideDuration={4000} 
                onClose={handleCloseToast}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert 
                    onClose={handleCloseToast} 
                    severity={toast.severity} 
                    sx={{ width: '100%' }}
                >
                    {toast.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Connect;