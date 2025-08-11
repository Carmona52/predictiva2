'use client'

import NavigationBar from "@/app/components/navigationBar";
import NavBar from "@/app/components/navBar";
import Upload from "@/app/components/upload";
import {Typography} from "@mui/material";
import {Box} from "@mui/material";

export default function Home() {
    return (
        <Box sx={{display: "flex", height: "100vh"}}>
            <NavigationBar/>

            <Box sx={{flexGrow: 1, display: "flex", flexDirection: "column"}}>
                <NavBar label="Subir archivo de historial de ventas"/>


                <Box sx={{flexGrow: 1, padding: 4, backgroundColor: "#F9FAFB"}}>

                    <Box sx={{mt:2, gap:15, p:5}}>
                        <Typography fontSize="20px" color="#013245">
                            Sube un archivo en formato CSV o Excel
                        </Typography>
                        <Typography fontSize="20px" color="#013245">
                            <span style={{fontWeight: "bold"}}>Columnas requeridas:</span> Productos, Fecha, Cantidad
                        </Typography>
                    </Box>

                    <Upload/>
                </Box>
            </Box>
        </Box>
    );
}
