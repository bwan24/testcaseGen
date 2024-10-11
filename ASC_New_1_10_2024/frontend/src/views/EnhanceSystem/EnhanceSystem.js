import React, { useState, useEffect } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";
import {
    Box,
    Typography,
    Tab,
    Tabs
} from "@mui/material";
import PropTypes from 'prop-types';
import DataLoadMap from "./DataLoadMap"
import OntologyDesign from "./OntologyDesign";
import DataLoadStardog from "./DataLoadStardog"
import { CORE_PURPLE_2 } from "../../Constants";

const useStyles = createUseStyles({
    container: {
        backgroundColor: 'white',
        padding: "25px",
        marginTop: "20px",
        boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
        marginLeft: "25px",
        marginRight: "25px"
    },
})

function EnhanceSystem(props) {
    const classes = useStyles();
    const navigate = useNavigate()
    const [value, setValue] = useState(props.tab);

    useEffect(() => {
        // const storedValue = localStorage.getItem('selectedTab');
        // if (storedValue) {
        //   setValue(parseInt(storedValue));
        // }
      }, []);

    const handleChange = (event, newValue) => {
        setValue(newValue);
        if (newValue === 0) {
            navigate("/enhanceSystem/ontology")
        } else if (newValue === 1) {
            navigate("/enhanceSystem/dataMapping")
        } else {
            navigate("/enhanceSystem/dataLoad")
        }
        // localStorage.setItem('selectedTab', newValue)
    };

    function CustomTabPanel(props) {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
            </div>
        );
    }

    CustomTabPanel.propTypes = {
        children: PropTypes.node,
        index: PropTypes.number.isRequired,
        value: PropTypes.number.isRequired,
    };

    function a11yProps(index) {
        return {
            id: `simple-tab-${index}`,
            'aria-controls': `simple-tabpanel-${index}`,
        };
    }

    return (
        <>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Enhance System</Typography>
            <Typography sx={{ color: CORE_PURPLE_2, fontStyle: 'italic' }}>The enhance system page is designed to allow you to make changes to the underlying ontology and data mapping to use throughout the rest of the app.</Typography>
            <Typography sx={{ color: CORE_PURPLE_2, fontStyle: 'italic' }}>Please start at step 1 with the ontology design and follow steps to map and upload data respectively.</Typography>
            <Box className={classes.container} sx={{ minHeight: "fit-content" }}>
                <Box sx={{ width: '100%' }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={props.tab} onChange={handleChange} aria-label="basic tabs example">
                            <Tab label="1. Ontology Design" {...a11yProps(0)} to="/enhanceSystem/ontology"/>
                            <Tab label="2. Data Load Mapping" {...a11yProps(1)} />
                            <Tab label="3. Stardog Data Upload" {...a11yProps(2)} />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        <OntologyDesign />
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={1}>
                        <DataLoadMap />
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                        <DataLoadStardog />
                    </CustomTabPanel>
                </Box>
            </Box>
        </>
    );
}

export default EnhanceSystem;