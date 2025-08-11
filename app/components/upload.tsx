import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const FileUploader: React.FC = () => {
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            setFileName(e.target.files[0].name);
        }
    };

    return (
        <Box
            sx={{
                width: '100dvh',
                height: '100vh',
                maxWidth: 900,
                mx: 'auto',
                mt: 6,
                textAlign: 'center',
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    height: '30dvh',
                    borderRadius: '16px',
                    backgroundColor: '#F4F3F3',
                    padding: 4,
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                }}
                onClick={() => document.getElementById('fileInput')?.click()}
            >
                <CloudUploadIcon sx={{ fontSize: 40, color: '#A3A3A3' }} />
                <Typography
                    variant="body2"
                    sx={{ color: '#013245', mt: 1 }}
                >
                    Arrastra y suelta tu archivo aquí
                    <br />
                    o haz clic para buscar
                </Typography>
                <input
                    type="file"
                    id="fileInput"
                    hidden
                    onChange={handleFileChange}
                />
            </Paper>

            {fileName && (
                <Box
                    mt={3}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    gap={1}
                >
                    <CheckCircleIcon sx={{ color: 'limegreen' }} />
                    <Typography
                        variant="body2"
                        sx={{ color: '#022B3A', fontWeight: 500 }}
                    >
                        {fileName} cargado correctamente.
                    </Typography>
                </Box>
            )}

            <Box mt={3} display="flex" justifyContent="center">
                <Button
                    variant="contained"
                    disabled={!fileName}
                    sx={{
                        mt: 2,
                        backgroundColor: '#022B3A',
                        borderRadius: '8px',
                        px: 4,
                        py: 1.2,
                        textTransform: 'none',
                        fontWeight: 'bold',
                        '&:hover': { backgroundColor: '#01425d' },
                    }}
                    onClick={() => {
                        console.log('Procesando archivo:', fileName);
                    }}
                >
                    Procesar archivo
                </Button>
            </Box>
        </Box>
    );
};

export default FileUploader;
