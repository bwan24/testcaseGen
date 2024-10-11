import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import { useNavigate } from "react-router-dom";
import {
    Typography,
    Box,
    Backdrop,
    CircularProgress,
    Button,
    FormControl,
    RadioGroup,
    Radio,
    FormControlLabel,
    Alert,
    Tabs,
    Tab,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody
} from "@mui/material";
import PropTypes from 'prop-types';
import { CORE_PURPLE, CORE_PURPLE_2, LIGHT_GRAY } from "../../../Constants"
import CheckIcon from '@mui/icons-material/Check';

const useStyles = createUseStyles({
    container: {
        backgroundColor: 'white',
        padding: "25px",
        marginTop: "20px",
        boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
        marginLeft: "25px",
        marginRight: "25px"
    },
    button: {
        backgroundColor: CORE_PURPLE,
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        }
    },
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
    },
    description: {
        marginLeft: "30px",
        color: CORE_PURPLE_2,
        fontStyle: 'italic'
    },
})

function SupplierPrioritization() {
    const classes = useStyles();
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState(1)
    const [saveResults, setSaveResults] = useState(false)
    const [error, setError] = useState(false)
    const [tabValue, setTabValue] = useState(0)
    const [reorderPoint, setReorderPoint] = useState("")
    const [maxReplenishment, setMaxReplenishment] = useState("")
    const [criteria, setCriteria] = useState('')
    const [output, setOutput] = useState()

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

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const handleGenerate = () => {
        if (!criteria) {
            setError(true)
        } else {
            setLoading(true)
            setError(false)
            let simioInput = {
                "criteria": criteria,
            }

            // API to run simulation, need to add remaining endpoint URL
            // axios.post(process.env.REACT_APP_API_URL + "TO DO ADD URL HERE", simioInput, { responseType: 'blob' })
            //     .then(response => {
            //         console.log("API RESPONSE:")
            //         console.log(response)
            //         setLoading(false)
            //         setStep(2)
            //         setOutput(response)
            //     })
            //     .catch((e) => {
            //         console.log(e)
            //     })
        }
    }

    const handleSaveResults = () => {
        // API call to save output as new baseline, need to add remaining endpoint URL
        // axios.post(process.env.REACT_APP_API_URL + "TO DO ADD URL HERE", { responseType: 'blob' })
        //     .then(response => {
        //         console.log("SAVE FILE API RESPONSE:")
        //         console.log(response)
        //         setSaveResults(true)
        //     })
        //     .catch((e) => {
        //         console.log(e)
        //     })
    }

    const handleRadioChange = (event) => {
        setCriteria(event.target.value)
    }

    return (
        <>
            <Backdrop open={loading}>
                <CircularProgress color="secondary"></CircularProgress>
            </Backdrop>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>What-If Scenarios</Typography>
            <Typography sx={{ color: CORE_PURPLE_2, fontStyle: 'italic' }}>The what-if scenarios page allows you to run a simulation model to see how changes in paramters will impact an outcome.</Typography>
            <Box className={classes.container}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>Suppliers Prioritization</Typography>
                        <Typography>The suppliers prioritization model allows you to change the criteria for selecting suppliers</Typography>
                    </Box>
                    {
                        step === 2 ?
                            <Box>
                                <Button variant="contained" className={classes.button} sx={{ marginRight: "20px", marginBottom: '20px' }} onClick={() => handleSaveResults()}>Save Results</Button>
                                <Button variant="contained" className={classes.button} sx={{ marginBottom: '20px' }} onClick={() => navigate("/whatifScenarios")}>Run a New Scenario</Button>
                            </Box>
                            : <></>
                    }
                </Box>
                <Box sx={{ marginTop: "20px" }}>
                    {
                        step === 1 ?
                            <Box sx={{ padding: "0px 25px 0px 25px" }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: CORE_PURPLE_2 }}>Criteria</Typography>
                                <Typography>Pick the selection criteria you'd like to apply</Typography>
                                <FormControl>
                                    <RadioGroup sx={{ marginTop: "10px" }} onChange={handleRadioChange} value={criteria}>
                                        <FormControlLabel value="byCost" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Cost</Typography>} />
                                        <Typography className={classes.description}>If selected, the model will prioritize selection by cost per unit.</Typography>
                                        <FormControlLabel value="byLeadTime" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Lead Time</Typography>} />
                                        <Typography className={classes.description}>If selected, the model will prioritize selection by lead time.</Typography>
                                        <FormControlLabel value="both" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Both</Typography>} />
                                        <Typography className={classes.description}>If selected, the model will prioritize selection by cost per unit and lead time.</Typography>
                                    </RadioGroup>
                                </FormControl>
                                {
                                    error ?
                                        <Typography sx={{ color: 'red', marginTop: "20px" }}>Please select a criteria from above</Typography>
                                        : <></>
                                }
                                <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
                                    <Button variant="contained" size="large" disabled={loading} className={classes.button} onClick={() => navigate("/whatifScenarios")}>Back</Button>
                                    <Button variant="contained" disabled={loading} className={classes.button} onClick={() => handleGenerate()}>Generate</Button>
                                </Box>
                            </Box>
                            : step === 2 ?
                                <>
                                    {
                                        saveResults ?
                                            <Alert icon={<CheckIcon />} severity="success" className={classes.alert}>Results Successfully Saved as New Baseline</Alert>
                                            : <></>
                                    }
                                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                        <Tabs value={tabValue} onChange={handleTabChange}>
                                            <Tab label="Output" {...a11yProps(0)} />
                                            <Tab label="Parameters" {...a11yProps(1)} />
                                        </Tabs>
                                    </Box>
                                    <CustomTabPanel value={tabValue} index={0}>
                                        <TableContainer>
                                            <Table sx={{ backgroundColor: LIGHT_GRAY }}>
                                                <TableHead className={classes.tableHeader}>
                                                    <TableRow>
                                                        <TableCell width="40%">Metric</TableCell>
                                                        <TableCell width="30%">Baseline Output</TableCell>
                                                        <TableCell width="30%" sx={{ fontWeight: 'bold' }}>New Output</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody className={classes.tableBody}>
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </CustomTabPanel>
                                    <CustomTabPanel value={tabValue} index={1}>
                                        <TableContainer sx={{ marginTop: "10px" }}>
                                            <Table sx={{ backgroundColor: LIGHT_GRAY }}>
                                                <TableHead className={classes.tableHeader}>
                                                    <TableRow>
                                                        <TableCell width="30%">Baseline</TableCell>
                                                        <TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody className={classes.tableBody}>
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </CustomTabPanel>
                                </>
                                : <></>
                    }
                </Box>
            </Box>
        </>
    );
}

export default SupplierPrioritization;