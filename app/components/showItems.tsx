import React from 'react';
import {
    Box,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

interface ProductRequirement {
    producto: string;
    requerimiento: string;
    comentarios: string;
}

const data: ProductRequirement[] = [
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
    {producto: 'Harina', requerimiento: '450 kg', comentarios: 'Aumento por puente vacacional'},
];

const ShowItems: React.FC = () => {
    const handleUpload = () => {
        console.log('Subir nuevo archivo');
    };

    const handleDownload = () => {
        console.log('Descargar archivo');
    };

    return (
        <Box sx={{p: 4}}>
            <Box sx={{mb: 2}}>
                <Button
                    variant="contained"
                    sx={{
                        width: '254px',
                        backgroundColor: '#022B3A',
                        color: 'white',
                        textTransform: 'none',
                        borderRadius: '8px',
                        px: 2,
                        justifyContent: 'space-between',
                    }}
                >
                    Fecha
                    <KeyboardArrowDownIcon/>
                </Button>
            </Box>

            <TableContainer
                component={Paper}
                sx={{
                    borderRadius: 3,
                    overflowX: 'auto',
                }}
            >
                <Table>
                    <TableHead>
                        <TableRow
                            sx={{
                                backgroundColor: '#F5F5F5',
                            }}
                        >
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    textAlign: 'center',
                                    borderTopLeftRadius: '12px',
                                }}
                            >
                                Producto
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    textAlign: 'center',
                                }}
                            >
                                Requerimiento estimado
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: 'bold',
                                    textAlign: 'center',
                                    borderTopRightRadius: '12px',
                                }}
                            >
                                Comentarios
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, index) => (
                            <TableRow key={index} sx={{'&:nth-of-type(even)': {backgroundColor: '#FAFAFA'}}}>
                                <TableCell sx={{textAlign: 'center'}}>{row.producto}</TableCell>
                                <TableCell sx={{textAlign: 'center'}}>{row.requerimiento}</TableCell>
                                <TableCell sx={{textAlign: 'center'}}>{row.comentarios}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box
                sx={{
                    mt: 3,
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 8,

                }}
            >
                    <Button
                        variant="outlined"
                        sx={{
                            color: '#022B3A',
                            borderColor: '#022B3A',
                            textTransform: 'none',
                            borderRadius: '8px',
                            width: '254px',
                            px: 3,
                        }}
                        onClick={handleUpload}
                    >
                        Subir nuevo
                    </Button>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#022B3A',
                            color: 'white',
                            textTransform: 'none',
                            borderRadius: '8px',
                            width: '254px',
                            px: 3,
                        }}
                        onClick={handleDownload}
                    >
                        Descargar
                    </Button>

            </Box>
        </Box>
    );
};

export default ShowItems;
