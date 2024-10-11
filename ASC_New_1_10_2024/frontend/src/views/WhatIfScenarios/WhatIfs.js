import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import { useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Stack,
    Button
} from "@mui/material";
import { CORE_PURPLE, CORE_PURPLE_2 } from "../../Constants";
import PeopleIcon from '@mui/icons-material/People';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory';

const useStyles = createUseStyles({
    container: {
        backgroundColor: 'white',
        padding: "25px",
        boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
        margin: "20px 25px 0px 25px",
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: "425px",
        flexWrap: 'wrap',
        height: 'fit-content'
    },
    modelContainer: {
        backgroundColor: 'white',
        padding: "25px",
        boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
        margin: "20px 25px 0px 25px",
        height: "fit-content"
    },
    inputContainer: {
        border: "1px solid gray",
        borderRadius: "5px",
        padding: "25px",
        width: "30%",
        height: 'inherit',
        margin: "20px"
    },
    icon: {
        width: "60px",
        height: "60px",
        color: CORE_PURPLE_2,
        alignSelf: 'center',
    },
    button: {
        backgroundColor: CORE_PURPLE,
        width: "20%",
        alignSelf: 'center',
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        }
    },
})

function WhatIfs(props) {
    const classes = useStyles();
    const navigate = useNavigate()
    const [selectedModel, setSelectedModel] = useState(props.selectedModel)

    const handleModelSelect = (model) => {
        console.log(model)
        setSelectedModel(model)
        if (model === 'production') {
            navigate("/whatifScenarios/productionSchedule")
        } else if (model === 'transport') {
            navigate("/whatifScenarios/transport")
        } else if (model === 'replenishment') {
            navigate("/whatIfScenarios/replenishment")
        } else if (model === 'supplierPrioritization') { 
            navigate("/whatIfScenarios/supplierPrioritization")
        }
    }

    return (
        <>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>What-If Scenarios</Typography>
            <Typography sx={{ color: CORE_PURPLE_2, fontStyle: 'italic' }}>The what-if scenarios page allows you to run a simulation model to see how changes in parameters will impact an outcome.</Typography>
            <Box className={classes.container}>
                {/* <Stack direction="row" spacing={5} sx={{ width: "95%" }}> */}
                    <Box className={classes.inputContainer}>
                        <Stack direction="column" spacing={2} sx={{ textAlign: 'center' }}>
                            <PeopleIcon className={classes.icon} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Production Schedule Model</Typography>
                            <Typography>The production schedule model allows you to change FTE quantities and worker schedules for all of the plants within your network</Typography>
                            <Button variant="contained" className={classes.button} onClick={() => handleModelSelect("production")}>Select</Button>
                        </Stack>
                    </Box>
                    <Box className={classes.inputContainer}>
                        <Stack direction="column" spacing={2} sx={{ textAlign: 'center' }}>
                            <AltRouteIcon className={classes.icon} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Transport/Logistics Model</Typography>
                            <Typography>This transport/logistics model allows you to change the methods of product transfer between sites in your network</Typography>
                            <Button variant="contained" className={classes.button} onClick={() => handleModelSelect("transport")}>Select</Button>
                        </Stack>
                    </Box>
                    <Box className={classes.inputContainer}>
                        <Stack direction="column" spacing={2} sx={{ textAlign: 'center' }}>
                            <InventoryIcon className={classes.icon} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Replenishment Policy</Typography>
                            <Typography>The replenishment policy model allows you change the reorder point and maximum replenishment (Min/Max policy) for raw materials at a facility</Typography>
                            <Button variant="contained" className={classes.button} onClick={() => handleModelSelect("replenishment")}>Select</Button>
                        </Stack>
                    </Box>
                    <Box className={classes.inputContainer}>
                        <Stack direction="column" spacing={2} sx={{ textAlign: 'center' }}>
                            <LocalShippingIcon className={classes.icon} />
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Suppliers Prioritization</Typography>
                            <Typography>The suppliers prioritization model allows you to change the criteria for selecting suppliers</Typography>
                            <Button variant="contained" className={classes.button} onClick={() => handleModelSelect("supplierPrioritization")}>Select</Button>
                        </Stack>
                    </Box>
                {/* </Stack> */}
            </Box>
        </>
    );
}

export default WhatIfs;