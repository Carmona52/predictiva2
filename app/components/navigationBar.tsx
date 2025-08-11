'use client';

import React from 'react';
import {
    Box,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { useRouter } from 'next/navigation';

interface NavItem {
    text: string;
    icon: React.ReactElement;
    path: string;
}

const NavigationSidebar: React.FC = () => {
    const router = useRouter();

    const topItems: NavItem[] = [
        { text: 'Inicio', icon: <HomeIcon />, path: '/' },
        { text: 'Productos', icon: <ShoppingBagIcon />, path: '/productos' },
    ];

    const bottomItem: NavItem = {
        text: 'Salir',
        icon: <ExitToAppIcon />,
        path: '/login',
    };

    return (
        <Box
            sx={{
                width: '240px',
                height: '100dvh',
                backgroundColor: '#003D52',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                paddingTop: 4,
            }}
        >
            <List>
                {topItems.map(({ text, icon, path }) => (
                    <ListItem
                        button
                        key={text}
                        onClick={() => router.push(path)}
                    >
                        <ListItemIcon sx={{ color: 'white' }}>{icon}</ListItemIcon>
                        <ListItemText primary={text} />
                    </ListItem>
                ))}
            </List>

            <Box sx={{ mt: 'auto' }}>
                <List>
                    <ListItem
                        button
                        key={bottomItem.text}
                        onClick={() => router.push(bottomItem.path)}
                    >
                        <ListItemIcon sx={{ color: 'white' }}>{bottomItem.icon}</ListItemIcon>
                        <ListItemText primary={bottomItem.text} />
                    </ListItem>
                </List>
            </Box>
        </Box>
    );
};

export default NavigationSidebar;
