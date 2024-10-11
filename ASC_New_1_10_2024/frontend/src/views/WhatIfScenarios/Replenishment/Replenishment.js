import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import { useNavigate } from "react-router-dom";
import {
    Typography,
    Box,
    Backdrop,
    CircularProgress,
    Button,
    TextField,
    Stack,
    Alert,
    Tabs,
    Tab,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    FormControl,
    Select,
    MenuItem,
    IconButton,
    Grid
} from "@mui/material";
import PropTypes from 'prop-types';
import { CORE_PURPLE, CORE_PURPLE_2, LIGHT_GRAY } from "../../../Constants"
import CheckIcon from '@mui/icons-material/Check';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';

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
})

function Replenishment() {
    const classes = useStyles();
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState(1)
    const [saveResults, setSaveResults] = useState(false)
    const [error, setError] = useState(false)
    const [tabValue, setTabValue] = useState(0)
    const [output, setOutput] = useState()
    const [inputParams, setInputParams] = useState({
        0: {
            "facility": "",
            "rawMaterial": "",
            "reorderPoint": "",
            "maxReplenishment": ""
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

    const handleFacilityChange = (key, event) => {
        setInputParams({ ...inputParams, [key]: { ...inputParams[key], facility: event.target.value } })
    }

    const handleRawMaterialChange = (key, event) => {
        setInputParams({ ...inputParams, [key]: { ...inputParams[key], rawMaterial: event.target.value } })
    }

    const handleReorderPointChange = (key, event) => {
        setInputParams({ ...inputParams, [key]: { ...inputParams[key], reorderPoint: event.target.value } })
    }

    const handleMaxReplenishmentChange = (key, event) => {
        setInputParams({ ...inputParams, [key]: { ...inputParams[key], maxReplenishment: event.target.value } })
    }

    const removeInput = (key, event) => {
        setInputParams(previous => {
            const { [key]: _, ...remainingParams } = previous

            // updates to sequential keys
            const newInputParams = {}
            let newKey = 0
            for (const [_, value] of Object.entries(remainingParams)) {
                newInputParams[newKey] = value
                newKey++
            }

            return newInputParams
        })
    }

    const handleGenerate = () => {
        const checkObjectEmpty = (obj) => {
            return Object.values(obj).some(value => value === "")
        }

        if (Object.values(inputParams).some(checkObjectEmpty)) {
            setError(true)
        } else {
            setLoading(true)
            setError(true)
            let simioInput = inputParams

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
                        <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>Replenishment Policy</Typography>
                        <Typography>The replenishment policy model allows you change the reorder point and maximum replenishment (Min/Max policy) for raw materials at a facility</Typography>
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
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: CORE_PURPLE_2 }}>Input Parameters</Typography>
                                <Typography sx={{ marginBottom: '25px' }}>Enter a value for each input parameter below</Typography>
                                {
                                    Object.keys(inputParams).map((key, index) => {
                                        return (
                                            <Grid container spacing={4} key={index} sx={{ marginTop: "10px" }}>
                                                <Grid item>
                                                    <Stack direction="row" spacing={1}>
                                                        <Typography sx={{ paddingTop: "15px", color: CORE_PURPLE }}>Location:</Typography>
                                                        <FormControl>
                                                            <Select
                                                                id="facility"
                                                                defaultValue=""
                                                                value={inputParams[key][0]}
                                                                onChange={(event) => handleFacilityChange(key, event)}
                                                                sx={{ width: "200px", marginBottom: "20px", }}
                                                                disabled={loading}
                                                            >
                                                                <MenuItem key={1} value="FC001" sx={{ fontSize: "17px" }}>Facility 1</MenuItem>
                                                                <MenuItem key={2} value="FC002" sx={{ fontSize: "17px" }}>Facility 2</MenuItem>
                                                                <MenuItem key={3} value="FC003" sx={{ fontSize: "17px" }}>Facility 3</MenuItem>
                                                            </Select>
                                                        </FormControl>
                                                    </Stack>

                                                </Grid>
                                                <Grid item>
                                                    <Stack direction="row" spacing={1}>
                                                        <Typography sx={{ paddingTop: "15px", color: CORE_PURPLE }}>Raw Material:</Typography>
                                                        <FormControl>
                                                            <Select
                                                                id="raw-material"
                                                                defaultValue=""
                                                                value={inputParams[key][1]}
                                                                onChange={(event) => handleRawMaterialChange(key, event)}
                                                                sx={{ width: "200px", marginBottom: "20px", }}
                                                                disabled={loading}
                                                            >
                                                                <MenuItem key={1} value="material1" sx={{ fontSize: "17px" }}>Raw Material 1</MenuItem>
                                                                <MenuItem key={2} value="material2" sx={{ fontSize: "17px" }}>Raw Material 2</MenuItem>
                                                            </Select>
                                                        </FormControl>
                                                    </Stack>
                                                </Grid>
                                                <Grid item>
                                                    <Stack direction="row" spacing={1} sx={{ marginBottom: '30px' }}>
                                                        <Typography sx={{ paddingTop: "15px", color: CORE_PURPLE }}>Reorder Point:</Typography>
                                                        <TextField onChange={(event) => handleReorderPointChange(key, event)} sx={{ width: "100" }} disabled={loading} autoComplete="off" />
                                                    </Stack>
                                                </Grid>
                                                <Grid item>
                                                    <Stack direction="row" spacing={1}>
                                                        <Typography sx={{ paddingTop: "15px", color: CORE_PURPLE }}>Max Replenishment:</Typography>
                                                        <TextField onChange={(event) => handleMaxReplenishmentChange(key, event)} sx={{ width: "100" }} disabled={loading} autoComplete="off" />
                                                    </Stack>
                                                </Grid>
                                                {
                                                    index > 0 ?
                                                        <Grid item>
                                                            <IconButton sx={{ height: "55px", width: "55px" }} onClick={(event) => removeInput(key, event)}><RemoveCircleOutlineIcon /></IconButton>
                                                        </Grid>
                                                        : <></>
                                                }
                                                {
                                                    index === Object.keys(inputParams).length - 1 ?
                                                        <Grid item>
                                                            <IconButton sx={{ height: "55px", width: "55px" }} onClick={() => setInputParams({
                                                                ...inputParams, [index + 1]: {
                                                                    "facility": "",
                                                                    "rawMaterial": "",
                                                                    "reorderPoint": "",
                                                                    "maxReplenishment": ""
                                                                }
                                                            })}><AddCircleOutlineIcon /></IconButton>
                                                        </Grid>
                                                        :
                                                        <Grid item>
                                                            <IconButton sx={{ height: "55px", width: "55px" }} onClick={(event) => removeInput(key, event)}><RemoveCircleOutlineIcon /></IconButton>
                                                        </Grid>
                                                }
                                            </Grid>
                                        )
                                    })
                                }
                                {
                                    error ?
                                        <Typography sx={{ color: 'red', marginTop: "20px" }}>Please enter a value for each input parameter above</Typography>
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

export default Replenishment;