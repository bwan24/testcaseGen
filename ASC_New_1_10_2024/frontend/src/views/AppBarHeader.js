import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUseStyles } from "react-jss";
import {
    AppBar,
    Box,
    Toolbar,
    Typography,
    IconButton,
    Collapse,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Button
} from "@mui/material";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';

import { CORE_PURPLE_3, HOVER_COLOR } from '../Constants';

const useStyles = createUseStyles({
    headerBar: {
        backgroundColor: CORE_PURPLE_3
    },
    drawer: {
        width: '325px',
    },
    navButton: {
        color: 'white',
        "&:hover": {
            transform: "scale3d(1.01,1.01,1.01)",
        },
    }
})

function AppBarHeader() {
    const classes = useStyles()
    const navigate = useNavigate()
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [productionMenu, setProductionMenu] = useState(false)
    const [transportMenu, setTransportMenu] = useState(false)
    const [whatIfExpand, setWhatIfExpand] = useState(false)
    const [enhanceExpand, setEnhanceExpand] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(0)

    const handleProductionMenu = () => {
        setProductionMenu(!productionMenu)
    }

    const handleTransportMenu = () => {
        setTransportMenu(!transportMenu)
    }

    const handleWhatIfExpand = () => {
        setWhatIfExpand(!whatIfExpand)
    }

    const handleEnhanceExpand = () => {
        setEnhanceExpand(!enhanceExpand)
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" className={classes.headerBar}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                        onClick={() => setDrawerOpen(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>Autonomous Supply Chain</Typography>
                    <Box sx={{ marginRight: '25px' }}>
                        <Button className={classes.navButton} onClick={() => { navigate("/") }}>Overview</Button>
                        <Button className={classes.navButton} onClick={() => { navigate("/whatIfScenarios") }}>What-If Scenarios</Button>
                        <Button className={classes.navButton} onClick={() => { navigate("/enhanceSystem/ontology") }}>Enhance System</Button>
                    </Box>
                    <img src={require('../AccentureLogo.png')} style={{ width: "20px", height: "20px" }} />
                    <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                        <List className={classes.drawer}>
                            <ListItemButton onClick={() => { navigate("/"); setDrawerOpen(false); setSelectedIndex(0) }} selected={selectedIndex === 0}>
                                <ListItemText primary="Overview" primaryTypographyProps={{ fontWeight: 'bold' }} />
                            </ListItemButton>

                            <ListItemButton onClick={() => { navigate("/whatifScenarios"); setDrawerOpen(true); setSelectedIndex(7) }} selected={selectedIndex === 7}>
                                <ListItemText primary="What-If Scenarios" primaryTypographyProps={{ fontWeight: 'bold' }} />
                                <IconButton onClick={handleWhatIfExpand}>
                                    {whatIfExpand ? <ExpandLess /> : <ExpandMore />}
                                </IconButton>
                            </ListItemButton>
                            <Collapse in={whatIfExpand}>
                                {/* Production Schedule Model Dropdown */}
                                <List component="div" disablePadding>
                                    <ListItemButton sx={{ pl: 4 }} onClick={handleProductionMenu}>
                                        <ListItemText primary="Production Schedule Model" sx={{ marginRight: "10px" }} />
                                        {productionMenu ? <ExpandLess /> : <ExpandMore />}
                                    </ListItemButton>
                                    <Collapse in={productionMenu} timeout="auto" unmountOnExit>
                                        <List component="div" disablePadding>
                                            <ListItemButton sx={{ pl: 8 }} onClick={() => { navigate("/whatifScenarios/productionSchedule"); setDrawerOpen(false); setSelectedIndex(1) }} selected={selectedIndex === 1}>
                                                <ListItemText primary="FTEs" />
                                            </ListItemButton>
                                        </List>
                                    </Collapse>
                                </List>
                                {/* Transport Model Dropdown */}
                                <List component="div" disablePadding>
                                    <ListItemButton sx={{ pl: 4 }} onClick={handleTransportMenu}>
                                        <ListItemText primary="Transport/Logistics Model" sx={{ marginRight: "10px" }} />
                                        {transportMenu ? <ExpandLess /> : <ExpandMore />}
                                    </ListItemButton>
                                    <Collapse in={transportMenu} timeout="auto" unmountOnExit>
                                        <List component="div" disablePadding>
                                            <ListItemButton sx={{ pl: 8 }} onClick={() => { navigate("/whatifScenarios/transport"); setDrawerOpen(false); setSelectedIndex(2) }} selected={selectedIndex === 2}>
                                                <ListItemText primary="Production Routing" />
                                            </ListItemButton>
                                        </List>
                                    </Collapse>
                                </List>
                                <ListItemButton sx={{ pl: 4}} onClick={() => { navigate("/whatIfScenarios/replenishment"); setDrawerOpen(true); setSelectedIndex(7) }} selected={selectedIndex === 7}>
                                    <ListItemText primary="Replenishment Policy" />
                                </ListItemButton>
                                <ListItemButton sx={{ pl: 4}} onClick={() => { navigate("/whatIfScenarios/supplierPrioritization"); setDrawerOpen(true); setSelectedIndex(8) }} selected={selectedIndex === 8}>
                                    <ListItemText primary="Supplier Prioritization" />
                                </ListItemButton>
                            </Collapse>
                            <ListItemButton onClick={() => { navigate("/enhanceSystem/ontology"); setDrawerOpen(true); setSelectedIndex(6) }} selected={selectedIndex === 6}>
                                <ListItemText primary="Enhance System" primaryTypographyProps={{ fontWeight: 'bold' }} />
                                <IconButton onClick={handleEnhanceExpand}>
                                    {enhanceExpand ? <ExpandLess /> : <ExpandMore />}
                                </IconButton>
                            </ListItemButton>
                            <Collapse in={enhanceExpand}>
                                <List component="div" disablePadding>
                                    <ListItemButton sx={{ pl: 4 }} onClick={() => { navigate("/enhanceSystem/ontology"); setDrawerOpen(false); setSelectedIndex(3) }} selected={selectedIndex === 3}>
                                        <ListItemText primary="Ontology Design"></ListItemText>
                                    </ListItemButton>
                                    <ListItemButton sx={{ pl: 4 }} onClick={() => { navigate("/enhanceSystem/dataMapping"); setDrawerOpen(false); setSelectedIndex(4) }} selected={selectedIndex === 4}>
                                        <ListItemText primary="Data Load Mapping"></ListItemText>
                                    </ListItemButton>
                                    <ListItemButton sx={{ pl: 4 }} onClick={() => { navigate("/enhanceSystem/dataLoad"); setDrawerOpen(false); setSelectedIndex(5) }} selected={selectedIndex === 5}>
                                        <ListItemText primary="Stardog Data Upload"></ListItemText>
                                    </ListItemButton>
                                </List>
                            </Collapse>
                        </List>
                    </Drawer>
                </Toolbar>
            </AppBar>
        </Box>
    );
}

export default AppBarHeader;
