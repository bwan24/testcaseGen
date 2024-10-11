import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import {
    Typography,
    Box,
    Tab,
    Tabs,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    TableContainer
} from "@mui/material";
import PropTypes from 'prop-types';
import { CORE_PURPLE_2, LIGHT_GRAY } from "../../../Constants";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const useStyles = createUseStyles({
    tableHeader: {
        "& .MuiTableCell-head": {
            color: "white",
            backgroundColor: CORE_PURPLE_2,
            fontSize: "16px"
        },
    },
    tableBody: {
        "& .MuiTableCell-body": {
            fontSize: "16px"
        },
    },
    accordion: {
        marginBottom: '20px',
        backgroundColor: LIGHT_GRAY,
    },
    accordionTitle: {
        fontSize: "18px",
        fontWeight: 'bold'
    },
    outputChange: {
        "&.MuiTableCell-root": {
            backgroundColor: '#f4e6ff',
            fontWeight: 'bold',
            color: "#0041f0"
        }
    },
    newScenario: {
        "&.MuiTableCell-root": {
            backgroundColor: '#f4e6ff',
            fontWeight: 'bold'
        }
    }
})

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
            style={{ backgroundColor: LIGHT_GRAY }}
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

function ProductionRoutingOutput(props) {
    const classes = useStyles();
    let outputs = props.outputs
    let baseline = props.baseline
    const [tabValueDC, setTabValueDC] = useState(0)
    const [tabValuePlant, setTableValuePlant] = useState(0)

    const handleDCTabChange = (event, newValue) => {
        setTabValueDC(newValue);
    };

    const handlePlantTabChange = (event, newValue) => {
        setTableValuePlant(newValue)
    }

    const parseValueDisplay = (value) => {
        if (value.includes(",")) {
            value = value.replace(",", ".")
            return parseFloat(value).toFixed(2)
        }
        return value
    }

    return (
        <>
            {/* KPIS */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "10px" }}>KPIs</Typography>
            <Table sx={{ marginBottom: "25px", backgroundColor: LIGHT_GRAY }}>
                <TableHead className={classes.tableHeader}>
                    <TableRow>
                        <TableCell width="40%">Metric</TableCell>
                        <TableCell width="30%">Baseline</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody className={classes.tableBody}>
                    {
                        outputs.general.map((row, index) => {
                            let newScenario = row.split(";")
                            let baselineValue = baseline.general[index].split(";")
                            return (
                                <TableRow key={index}>
                                    <TableCell>{newScenario[0]}</TableCell>
                                    <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                    {
                                        baselineValue[1] === newScenario[1] ?
                                            <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                            : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                    }
                                </TableRow>
                            )
                        })
                    }
                </TableBody>
            </Table>
            {/* Distribution Centers */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "10px" }}>Distribution Centers</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', backgroundColor: LIGHT_GRAY }}>
                <Tabs value={tabValueDC} onChange={handleDCTabChange}>
                    <Tab label="Distribution Center 1" {...a11yProps(0)} />
                    <Tab label="Distribution Center 2" {...a11yProps(1)} />
                </Tabs>
            </Box>
            <CustomTabPanel value={tabValueDC} index={0}>
                <Table>
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell width="40%">Metric</TableCell>
                            <TableCell width="30%">Baseline</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className={classes.tableBody}>
                        {
                            outputs.dc1.map((row, index) => {
                                let newScenario = row.split(";")
                                let baselineValue = baseline.dc1[index].split(";")
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{newScenario[0]}</TableCell>
                                        <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                        {
                                            baselineValue[1] === newScenario[1] ?
                                                <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                        }
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </CustomTabPanel>
            <CustomTabPanel value={tabValueDC} index={1}>
                <Table>
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell width="40%">Metric</TableCell>
                            <TableCell width="30%">Baseline</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className={classes.tableBody}>
                        {
                            outputs.dc2.map((row, index) => {
                                let newScenario = row.split(";")
                                let baselineValue = baseline.dc2[index].split(";")
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{newScenario[0]}</TableCell>
                                        <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                        {
                                            baselineValue[1] === newScenario[1] ?
                                                <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                        }
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </CustomTabPanel>
            {/* Plants */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "10px", marginTop: '25px' }}>Plants</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', backgroundColor: LIGHT_GRAY }}>
                <Tabs value={tabValuePlant} onChange={handlePlantTabChange}>
                    <Tab label="FC001" {...a11yProps(0)} />
                    <Tab label="FC002" {...a11yProps(1)} />
                    <Tab label="FC003" {...a11yProps(2)} />
                </Tabs>
            </Box>
            <CustomTabPanel value={tabValuePlant} index={0}>
                <Table>
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell width="40%">Metric</TableCell>
                            <TableCell width="30%">Baseline</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className={classes.tableBody}>
                        {
                            outputs.plant1.map((row, index) => {
                                let newScenario = row.split(";")
                                let baselineValue = baseline.plant1[index].split(";")
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{newScenario[0]}</TableCell>
                                        <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                        {
                                            baselineValue[1] === newScenario[1] ?
                                                <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                        }
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </CustomTabPanel>
            <CustomTabPanel value={tabValuePlant} index={1}>
                <Table>
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell width="40%">Metric</TableCell>
                            <TableCell width="30%">Baseline</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className={classes.tableBody}>
                        {
                            outputs.plant2.map((row, index) => {
                                let newScenario = row.split(";")
                                let baselineValue = baseline.plant2[index].split(";")
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{newScenario[0]}</TableCell>
                                        <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                        {
                                            baselineValue[1] === newScenario[1] ?
                                                <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                        }
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </CustomTabPanel>
            <CustomTabPanel value={tabValuePlant} index={2}>
                <Table>
                    <TableHead className={classes.tableHeader}>
                        <TableRow>
                            <TableCell width="40%">Metric</TableCell>
                            <TableCell width="30%">Baseline</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className={classes.tableBody}>
                        {
                            outputs.plant3.map((row, index) => {
                                let newScenario = row.split(";")
                                let baselineValue = baseline.plant3[index].split(";")
                                return (
                                    <TableRow key={index}>
                                        <TableCell>{newScenario[0]}</TableCell>
                                        <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                        {
                                            baselineValue[1] === newScenario[1] ?
                                                <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                        }
                                    </TableRow>
                                )
                            })
                        }
                    </TableBody>
                </Table>
            </CustomTabPanel>
            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "10px", marginTop: "30px" }}>FTEs</Typography>
            <Accordion className={classes.accordion}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} className={classes.accordionTitle}>FC001</AccordionSummary>
                <AccordionDetails>
                    <TableContainer>
                        <Table>
                            <TableHead className={classes.tableHeader}>
                                <TableRow>
                                    <TableCell width="40%">Metric</TableCell>
                                    <TableCell width="30%">Baseline</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className={classes.tableBody}>
                                {
                                    outputs.plant1Fte.map((row, index) => {
                                        let newScenario = row.split(";")
                                        let baselineValue = baseline.plant1Fte[index].split(";")
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{newScenario[0]}</TableCell>
                                                <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                                {
                                                    baselineValue[1] === newScenario[1] ?
                                                        <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                        : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                }
                                            </TableRow>
                                        )
                                    })
                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
                </AccordionDetails>
            </Accordion>
            <Accordion className={classes.accordion}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} className={classes.accordionTitle}>FC002</AccordionSummary>
                <AccordionDetails>
                    <TableContainer>
                        <Table>
                            <TableHead className={classes.tableHeader}>
                                <TableRow>
                                    <TableCell width="40%">Metric</TableCell>
                                    <TableCell width="30%">Baseline</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className={classes.tableBody}>
                                {
                                    outputs.plant2Fte.map((row, index) => {
                                        let newScenario = row.split(";")
                                        let baselineValue = baseline.plant2Fte[index].split(";")
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{newScenario[0]}</TableCell>
                                                <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                                {
                                                    baselineValue[1] === newScenario[1] ?
                                                        <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                        : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                }
                                            </TableRow>
                                        )
                                    })
                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
                </AccordionDetails>
            </Accordion>
            <Accordion className={classes.accordion}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} className={classes.accordionTitle}>FC003</AccordionSummary>
                <AccordionDetails>
                    <TableContainer>
                        <Table>
                            <TableHead className={classes.tableHeader}>
                                <TableRow>
                                    <TableCell width="40%">Metric</TableCell>
                                    <TableCell width="30%">Baseline</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className={classes.tableBody}>
                                {
                                    outputs.plant3Fte.map((row, index) => {
                                        let newScenario = row.split(";")
                                        let baselineValue = baseline.plant3Fte[index].split(";")
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{newScenario[0]}</TableCell>
                                                <TableCell>{parseValueDisplay(baselineValue[1])}</TableCell>
                                                {
                                                    baselineValue[1] === newScenario[1] ?
                                                        <TableCell className={classes.newScenario}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                        : <TableCell className={classes.outputChange}>{parseValueDisplay(newScenario[1])}</TableCell>
                                                }
                                            </TableRow>
                                        )
                                    })
                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
                </AccordionDetails>
            </Accordion>
        </>
    );
}

export default ProductionRoutingOutput;