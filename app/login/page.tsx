'use client'
import React from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    Link,
} from '@mui/material';
import { LiaCartArrowDownSolid } from 'react-icons/lia';
import { useRouter } from 'next/navigation';



const LoginScreen = () => {
    const router = useRouter();
    return (
        <Box
            sx={{
                backgroundColor: '#022b3a',
                height: '100vh',
                width: '100vw',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: 350,
                    textAlign: 'center',

                }}
            >
                <LiaCartArrowDownSolid size={80} color="white" style={{ marginBottom: 32 }} />

                <TextField
                    fullWidth
                    label="USUARIO"
                    variant="outlined"
                    margin="normal"
                    InputLabelProps={{ style: { color: 'white' } }}
                    InputProps={{
                        style: { color: 'white' },
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': { borderColor: 'white' },
                            '&:hover fieldset': { borderColor: '#00bcd4' },
                            '&.Mui-focused fieldset': { borderColor: '#00bcd4' },
                        },
                        mb: 2,
                    }}
                />

                <TextField
                    fullWidth
                    label="CONTRASEÑA"
                    type="password"
                    variant="outlined"
                    margin="normal"
                    InputLabelProps={{ style: { color: 'white' } }}
                    InputProps={{
                        style: { color: 'white' },
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': { borderColor: 'white' },
                            '&:hover fieldset': { borderColor: '#00bcd4' },
                            '&.Mui-focused fieldset': { borderColor: '#00bcd4' },
                        },
                        mb: 2,
                    }}
                />


                <Button
                    variant="contained"
                    fullWidth
                    onClick={()=> router.push('/')}
                    sx={{
                        backgroundColor: '#ffffff',
                        color: '#022b3a',
                        fontWeight: 'bold',
                        mb: 2,
                        '&:hover': {
                            backgroundColor: '#e0e0e0',
                        },
                    }}
                >
                    INICIAR SESIÓN
                </Button>


                <Typography variant="body2" sx={{ color: 'white' }}>
                    ¿No tienes una cuenta?{' '}
                    <Link href="/register" underline="none" sx={{ color: 'white', fontWeight: 'bold' }}>
                        Regístrate.
                    </Link>
                </Typography>
            </Box>
        </Box>
    );
};

export default LoginScreen;
