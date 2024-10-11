import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Typography,
    Box,
    Grid,
    FormControl,
    Select,
    MenuItem,
    Stack,
    CircularProgress,
    Backdrop,
    Button,
    Alert,
    Tabs,
    Tab,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer
} from "@mui/material";
import Papa from 'papaparse'
import PropTypes from 'prop-types';
import { CORE_PURPLE, CORE_PURPLE_2, LIGHT_GRAY } from "../../../Constants";
import { fteParameters } from "../../../Data";
import FtesParamInput from "./FtesParamInput";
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
    spanText: {
        color: CORE_PURPLE_2
    },
    alert: {
        marginTop: "20px",
        backgroundColor: "#b3e6b3",
        fontWeight: 'bold'
    },
    inputContainer: {
        border: "1px solid gray",
        borderRadius: "5px",
        padding: "25px",
        boxShadow: "2px 4px 12px #00000014",
        width: "80%",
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
    button: {
        backgroundColor: CORE_PURPLE,
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        },
        '&.MuiButton-root.Mui-disabled': {
            border: '1px solid rgba(0, 0, 0, 0.12)'
        }
    },
    disabledButton: {
        backgroundColor: 'gray',
        '&.MuiButtonBase-root:hover': {
            backgroundColor: 'gray'
        },
        '&.MuiButton-root.Mui-disabled': {
            border: '1px solid rgba(0, 0, 0, 0.12)'
        }
    },
})

function Ftes() {
    const classes = useStyles()
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [plant, setPlant] = useState("")
    const [loading, setLoading] = useState(false)
    const [baselineParameters, setBaselineParameters] = useState([])
    const [baselineWorkSchedule, setBaselineWorkSchedule] = useState([])
    const [newParams, setNewParams] = useState({
        "workSchedule": {},
        "Assembly 1 - Top Half": "",
        "Assembly 1 - Bottom Half": "",
        "Assembly 2 - Top Half": "",
        "Assembly 2 - Bottom Half": "",
        "Assembly 3 - Top Half": "",
        "Assembly 3 - Bottom Half": "",
        "Mother Board Inspection": ""
    })
    const [baselineOuput, setBaselineOutput] = useState()
    const [simioOutput, setSimioOutput] = useState()
    const [saveResults, setSaveResults] = useState(false)
    const [tabValue, setTabValue] = useState(0)

    const handlePlantChange = (event) => {
        setPlant(event.target.value)

        let baselineParams = require("./Baseline/ProcessingTimesAndResources.csv")
        Papa.parse(baselineParams, {
            download: true,
            complete: function (results) {
                let params = results.data.filter(val => val[5] === event.target.value).filter(val => val[0].includes("Assembly") || val[0].includes("MotherBoardInspection"))
                params.forEach((item, index) => {
                    if (item[0].includes("Assembly")) { // trim metric name for display
                        item[0] = "Assembly " + item[0].replace(/_/g, ' ').replace(' ' + event.target.value + '.', ' -').replace(/([A-Z])/g, ' $1').trim().slice(8).slice(0, -8).trim()
                    } else {
                        item[0] = item[0].slice(0, -3).replace(/([A-Z])/g, ' $1') // trim motherboard inspection name for display
                    }
                })
                setBaselineParameters(params)                                                                                                                                                                                               
            }
        })

        let workSchedule = require("./Baseline/WorkSchedule_" + event.target.value + ".csv")
        Papa.parse(workSchedule, {
            download: true,
            complete: function (results) {
                setBaselineWorkSchedule([results.data[1][1].substring(results.data[1][1].indexOf(' ')).slice(0, -6) + " AM", results.data[1][2].substring(results.data[1][2].indexOf(' ')).slice(0, -6) + " PM"])
            }
        })
    }

    const handleNewWorkScheduleText = () => {
        let string = ""
        Object.keys(newParams.workSchedule).map((schedule, index) => {
            let start = newParams.workSchedule[schedule][0].format('h:mm A')
            let end = newParams.workSchedule[schedule][1].format('h:mm A')
            if (index === 0) {
                string = start + " to " + end
            } else if (schedule < Object.keys(newParams.workSchedule).length) {
                if (index === Object.keys(newParams.workSchedule).length - 1) {
                    string += " and " + start + " to " + end
                } else {
                    string += ", " + start + " to " + end
                }
            }
        })
        return string
    }

    const handleSaveResults = () => {
        // API call to save simio files as new baseline
        axios.post(process.env.REACT_APP_API_URL + "api/replace-csvs", { responseType: 'blob' })
            .then(response => {
                console.log("SAVE FILE API RESPONSE:")
                console.log(response)
                setSaveResults(true)
            })
            .catch((e) => {
                console.log(e)
            })
    }

    console.log("Baseline output file content to display (baselineOutput variable):")
    console.log(baselineOuput)

    console.log("New scenario output file content to display (simioOutput variable):")
    console.log(simioOutput)

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const parseValueDisplay = (value) => {
        if (value.includes(".")) {
            return parseFloat(value).toFixed(2)
        }
        return value
    }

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
            <Backdrop open={loading}>
                <CircularProgress color="secondary"></CircularProgress>
            </Backdrop>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>What-If Scenarios</Typography>
            <Typography sx={{ color: CORE_PURPLE_2, fontStyle: 'italic' }}>The what-if scenarios page allows you to run a simulation model to see how changes in paramters will impact an outcome.</Typography>
            <Box className={classes.container}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>Production Schedule Model: FTEs</Typography>
                        <Typography>The production schedule model allows you to change FTE quantities and worker schedules for all of the plants within your network</Typography>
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
                {
                    step === 1 ? // Screen to update input parameters
                        <Box sx={{ marginTop: "25px", padding: "0px 25px 0px 25px" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', paddingTop: "15px" }}>1. Select a Location:</Typography>
                                <FormControl>
                                    <Select
                                        id="plant"
                                        value={plant}
                                        onChange={handlePlantChange}
                                        sx={{ width: "250px", marginBottom: "20px", }}
                                        disabled={loading}
                                    >
                                        <MenuItem key={1} value="P1" sx={{ fontSize: "17px" }}>Plant 1</MenuItem>
                                        <MenuItem key={2} value="P2" sx={{ fontSize: "17px" }}>Plant 2</MenuItem>
                                        <MenuItem key={3} value="P3" sx={{ fontSize: "17px" }}>Plant 3</MenuItem>
                                    </Select>
                                </FormControl>
                            </Stack>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', paddingTop: "15px" }}>2. Edit Input Parameters</Typography>
                            {
                                plant === "" ?
                                    <>
                                        <Typography>Select a plant to view the input parameters</Typography>
                                        <Box sx={{ border: "1px solid gray", padding: "25px", borderRadius: "5px", marginTop: '10px' }}>
                                            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                                                {
                                                    fteParameters.map((parameter, index) => {
                                                        return (
                                                            <Grid item xs={2} sm={4} md={4} key={index}>
                                                                <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                                                    <Typography sx={{ color: 'gray', width: "200px", paddingTop: "5px" }}>{parameter.name}</Typography>
                                                                    <Select
                                                                        value={parameter.value}
                                                                        id={parameter.name}
                                                                        sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                                        disabled={true}
                                                                    >
                                                                        <MenuItem key={index} value={parameter.value} sx={{ fontSize: "17px", justifyContent: "center" }}>{parameter.value}</MenuItem>
                                                                    </Select>
                                                                </Stack>
                                                            </Grid>
                                                        )
                                                    })
                                                }
                                            </Grid>
                                        </Box>
                                        <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
                                            <Button variant="contained" size="large" className={classes.button} onClick={() => navigate("/whatIfScenarios")}>Back</Button>
                                            <Button variant="contained" size="large" className={classes.disabledButton} disbaled="true">Generate</Button>
                                        </Box>
                                    </>
                                    : step === 1 ?
                                        <>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography>Initial values displayed are from the latest saved simulation</Typography>
                                                <Typography sx={{ color: CORE_PURPLE, fontStyle: 'italic' }}>*Editable parameters in purple</Typography>
                                            </Box>
                                            < FtesParamInput
                                                plant={plant}
                                                setStep={setStep}
                                                setLoading={setLoading}
                                                setNewParams={setNewParams}
                                                setBaselineOutput={setBaselineOutput}
                                                setSimioOutput={setSimioOutput}
                                                baselineWorkSchedule={baselineWorkSchedule}
                                            />
                                        </>
                                        : <></>
                            }
                        </Box >
                        : step === 2 && (baselineOuput && simioOutput) ? // screen to display output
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
                                                {
                                                    baselineOuput && simioOutput ?
                                                        baselineOuput.map((metric, index) => {
                                                            return (
                                                                // Placeholder code for demo, displaying local output files
                                                                // <TableRow key={index}>
                                                                //     <TableCell>{metric.Metric.replace("P1", "FC001").replace("P2", "FC002").replace("P3", "FC003")}</TableCell>
                                                                //     <TableCell>{parseValueDisplay(metric.Value)}</TableCell>
                                                                //     {/* <TableCell>{simioOutput[index].Value}</TableCell> */}
                                                                //     {
                                                                //         metric.Value === simioOutput[index].Value ?
                                                                //             <TableCell className={classes.newScenario}>{parseValueDisplay(simioOutput[index].Value)}</TableCell>
                                                                //             : <TableCell className={classes.outputChange}>{parseValueDisplay(simioOutput[index].Value)}</TableCell>
                                                                //     }
                                                                // </TableRow>
                                                                // Display for when pulling results from API
                                                                <TableRow key={index}>
                                                                    <TableCell>{metric.split(",")[0].replace("P1", "FC001").replace("P2", "FC002").replace("P3", "FC003")}</TableCell>
                                                                    {
                                                                        metric.includes(',\"') ?
                                                                            <TableCell>{metric.split(',\"')[1].split('"')[0].replace(".0000", "")}</TableCell>
                                                                            // : <TableCell>{metric.split(",")[1].replace(".0000", "")}</TableCell>
                                                                            : <TableCell>{metric.split(",")[1]}</TableCell>

                                                                    }
                                                                    {
                                                                        // simioOutput[index].includes(',\"') ?
                                                                        //     <TableCell>{simioOutput[index].split(',\"')[1].split('"')[0].replace(".0000", "")}</TableCell>
                                                                        //     : <TableCell>{simioOutput[index].split(",")[1].replace(".0000", "")}</TableCell>
                                                                        metric === simioOutput[index] ?
                                                                            simioOutput[index].includes(',\"') ?
                                                                                <TableCell className={classes.newScenario}>{simioOutput[index].split(',\"')[1].split('"')[0].replace(".0000", "")}</TableCell>
                                                                                : <TableCell className={classes.newScenario}>{simioOutput[index].split(",")[1].replace(".0000", "")}</TableCell>
                                                                            :
                                                                            simioOutput[index].includes(',\"') ?
                                                                                <TableCell className={classes.outputChange}>{simioOutput[index].split(',\"')[1].split('"')[0].replace(".0000", "")}</TableCell>
                                                                                : <TableCell className={classes.outputChange}>{simioOutput[index].split(",")[1].replace(".0000", "")}</TableCell>
                                                                    }
                                                                </TableRow>
                                                            )
                                                        })
                                                        : <></>
                                                }
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </CustomTabPanel>
                                <CustomTabPanel value={tabValue} index={1}>
                                    <Typography sx={{ fontSize: '18px' }}><span className={classes.spanText}>Baseline Work Schedule: </span>{baselineWorkSchedule[0]} to {baselineWorkSchedule[1]}</Typography>
                                    <Typography sx={{ fontSize: '18px' }}><span className={classes.spanText}> New Scenario Work Schedule: </span>{handleNewWorkScheduleText()}</Typography>
                                    <TableContainer sx={{ marginTop: "10px" }}>
                                        <Table sx={{ backgroundColor: LIGHT_GRAY }}>
                                            <TableHead className={classes.tableHeader}>
                                                <TableRow>
                                                    <TableCell width="40%">Work Station</TableCell>
                                                    <TableCell width="30%">Baseline - # of Workers</TableCell>
                                                    <TableCell sx={{ fontWeight: 'bold' }}>New Scenario - # of Workers</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody className={classes.tableBody}>
                                                {
                                                    fteParameters.map((row, index) => { // Uneditable parameters
                                                        return (
                                                            <TableRow key={index}>
                                                                <TableCell>{row.name}</TableCell>
                                                                <TableCell>{row.value}</TableCell>
                                                                <TableCell className={classes.newScenario}>{row.value}</TableCell>
                                                            </TableRow>
                                                        )
                                                    })
                                                }
                                                {
                                                    baselineParameters.map((param, index) => { // Editable parameters
                                                        return (
                                                            <TableRow key={index}>
                                                                <TableCell>{param[0]}</TableCell>
                                                                <TableCell>{param[3]}</TableCell>
                                                                {
                                                                    param[3] === newParams[param[0]] ?
                                                                        <TableCell className={classes.newScenario}>{newParams[param[0]]}</TableCell>
                                                                        : <TableCell className={classes.outputChange}>{newParams[param[0]]}</TableCell>
                                                                }
                                                            </TableRow>
                                                        )
                                                    })
                                                }
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </CustomTabPanel>
                            </>
                            : <></>
                }
            </Box>
        </>
    );
}

export default Ftes;