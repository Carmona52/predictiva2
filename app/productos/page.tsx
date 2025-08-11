'use client'

import NavigationBar from "@/app/components/navigationBar";
import NavBar from "@/app/components/navBar";
import ShowItems from "@/app/components/showItems";
import {Box, Typography} from "@mui/material";

export default function Home() {
    return (
        <Box sx={{display: "flex", height: "100vh"}}>
            <NavigationBar/>

            <Box sx={{flexGrow: 1, display: "flex", flexDirection: "column"}}>
                <NavBar label="Recomendaciones basadas en el Archivo cargado"/>


                <Box sx={{flexGrow: 1, padding: 4, backgroundColor: "#F9FAFB"}}>
                    <Box sx={{p: 5}}>
                        <Typography fontSize="20px" color="#013245">Sube un archivo en formato CSV o Excel</Typography>
                    </Box>

                    <ShowItems/>
                </Box>
            </Box>
        </Box>
    );
}
