import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import WhatshotIcon from '@mui/icons-material/Whatshot';

interface NavbarProps {
    label: string;
}

const CustomNavbar: React.FC<NavbarProps> = ({ label }) => {
    return (
        <AppBar
            position="static"
            sx={{
                backgroundColor: '#F4F3F3',
                boxShadow: 'none',
                height: '120px',
            }}
        >
            <Toolbar
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Typography variant="subtitle1" sx={{ color: '#022b3a', fontSize: '24px', p:5, fontWeight:"semibold" }}>
                    {label}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <WhatshotIcon sx={{ fontSize: 32, color: '#022b3a' }} />
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default CustomNavbar;
