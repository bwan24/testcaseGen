import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Typography,
    Box,
    Select,
    MenuItem,
    Stack,
    Button,
    IconButton,
    Grid,
    Divider
} from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { assembly1EditParams, assembly2EditParams, assembly3EditParams, fteNonEditParams, fteParameters, workSchedule1, workSchedule2, workSchedule3 } from "../../../Data";
import { CORE_PURPLE } from "../../../Constants";
import dayjs from "dayjs";
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import JSZip from "jszip";
import Papa from 'papaparse'

const useStyles = createUseStyles({
    button: {
        backgroundColor: CORE_PURPLE,
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        },
        '&.MuiButton-root.Mui-disabled': {
            border: '1px solid rgba(0, 0, 0, 0.12)'
        }
    },
})

function FtesParamInput(props) {
    let plant = props.plant
    let simioFiles = {}
    const classes = useStyles()
    const navigate = useNavigate()
    const [top1, setTop1] = useState("")
    const [bottom1, setBottom1] = useState("")
    const [top2, setTop2] = useState("")
    const [bottom2, setBottom2] = useState("")
    const [top3, setTop3] = useState("")
    const [bottom3, setBottom3] = useState("")
    const [disableButtons, setDisabledButtons] = useState(false)
    const [workSchedule, setWorkSchedule] = useState({
        0: [dayjs('2024-04-22T08:00:00'), dayjs('2024-04-22T17:00:00')]
    })
    const [error, setError] = useState(false)
    const [motherboard1, setMotherboard1] = useState("")
    const [motherboard2, setMotherboard2] = useState("")
    const [motherboard3, setMotherboard3] = useState("")

    useEffect(() => {
        getBaselineParams()
    }, [plant])

    const getBaselineParams = () => {
        let baselineParams = require("./Baseline/ProcessingTimesAndResources.csv")
        Papa.parse(baselineParams, {
            download: true,
            complete: function (results) {
                let params = results.data.filter(val => val[5] === plant).filter(val => val[0].includes("Assembly"))
                params.forEach((item, index) => {
                    item[0] = "Assembly " + item[0].replace(/_/g, ' ').replace(' ' + plant + '.', ' -').replace(/([A-Z])/g, ' $1').trim().slice(8).slice(0, -8).trim()
                })
                let motherboardParam = results.data.filter(val => val[5] === plant).filter(val => val[0].includes("MotherBoardInspection"))
                if (plant === 'P3') {
                    setTop1(params[0][3])
                    setBottom1(params[1][3])
                    setTop2(params[2][3])
                    setBottom2(params[3][3])
                    setTop3(params[4][3])
                    setBottom3(params[5][3])
                    setWorkSchedule({
                        0: [dayjs('2024-04-22T08:00:00'), dayjs('2024-04-22T17:00:00')]
                    })
                    setMotherboard3(motherboardParam[0][3])
                } else if (plant === 'P2') {
                    setTop2(params[0][3])
                    setBottom2(params[1][3])
                    setTop1(params[2][3])
                    setBottom1(params[3][3])
                    setWorkSchedule({
                        0: [dayjs('2024-04-22T08:00:00'), dayjs('2024-04-22T17:00:00')]
                    })
                    setMotherboard2(motherboardParam[0][3])
                } else {
                    setTop1(params[0][3])
                    setBottom1(params[1][3])
                    setWorkSchedule({
                        0: [dayjs('2024-04-22T08:00:00'), dayjs('2024-04-22T17:00:00')]
                    })
                    setMotherboard1(motherboardParam[0][3])
                }
            }
        })
    }

    const resetValues = () => {
        getBaselineParams()
    }

    const menuItems = (min, max) => {
        let items = []
        for (let i = min; i < max + 1; i++) {
            items.push(<MenuItem key={i} value={i} sx={{ fontSize: "17px", justifyContent: "center" }}>{i}</MenuItem>)
        }
        return items
    }

    const catchError = () => {
        if (plant === 'P1' && (top1 === "" || bottom1 === "")) {
            setError(true)
            return true
        } else if (plant === 'P2' && (top1 === "" || bottom1 === "" || top2 === "" || bottom2 === "")) {
            setError(true)
            return true
        } else if (plant === 'P3' && (top1 === "" || bottom1 === "" || top2 === "" || bottom2 === "" || top3 === "" || bottom3 === "")) {
            setError(true)
            return true
        }
        return false
    }

    const handleGenerate = () => {
        if (!catchError()) {
            props.setLoading(true)
            setDisabledButtons(true)

            props.setNewParams(value => { return { ...value, workSchedule: workSchedule } })

            let productionModeData = { // ProductionMode.csv (editable, same format for all three plants)
                "IsTableBased": true
            }
            simioFiles["productionMode"] = productionModeData

            if (plant === 'P1') {
                if (Object.keys(workSchedule).length > 1) { // WorkSchedule_P1.csv (editable)
                    let workSchedule1 = []
                    Object.keys(workSchedule).map((key, index) => {
                        workSchedule1.push({
                            "ShiftId": 1,
                            "StartingTime": workSchedule[key][0].format('M/D/YYYY h:mm:ss A'),
                            "EndingTime": workSchedule[key][1].format('M/D/YYYY h:mm:ss A'),
                            "ScheduleProperty1": "WorkScheduleP1",
                            "Editable": true
                        })
                    })
                    simioFiles["workSchedule1"] = workSchedule1
                } else {
                    let workSchedule1 = {
                        "ShiftId": 1,
                        "StartingTime": workSchedule[0][0].format('M/D/YYYY h:mm:ss A'),
                        "EndingTime": workSchedule[0][1].format('M/D/YYYY h:mm:ss A'),
                        "ScheduleProperty1": "WorkScheduleP1",
                        "Editable": true
                    }
                    simioFiles["workSchedule1"] = workSchedule1
                }

                let processingTimeAndResources = [ // ProcessingTimesAndResources.csv (editable)
                    {
                        "ObjectInstance": "Assembly1_P1.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top1,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P1',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly1_P1.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom1,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P1',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P1",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": motherboard1,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P1',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P3",
                        "ProcessingTime": "Random.Uniform(1.5,2)",
                        "MinNumberOfWorkers": 6,
                        "NumberOfWorkers": 6,
                        "MaxNumberOfWorkers": 6,
                        "PlantId": 'P2',
                        "UI_Editable": false
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P2",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": 4,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P2',
                        "UI_Editable": false
                    },
                ]
                processingTimeAndResources.push(...fteNonEditParams, ...assembly2EditParams, ...assembly3EditParams)
                simioFiles["processingTimeandResources"] = processingTimeAndResources
                props.setNewParams(value => { return { ...value, "Assembly 1 - Top Half": top1 } })
                props.setNewParams(value => { return { ...value, "Assembly 1 - Bottom Half": bottom1 } })
                props.setNewParams(value => { return { ...value, " Mother Board Inspection": motherboard1 } })

                // Files with no changes
                simioFiles["workSchedule2"] = workSchedule2
                simioFiles["workSchedule3"] = workSchedule3
            } else if (plant === 'P2') {
                if (Object.keys(workSchedule).length > 1) { // WorkSchedule_P2.csv (editable)
                    let workSchedule2 = []
                    Object.keys(workSchedule).map((key, index) => {
                        workSchedule2.push({
                            "ShiftId": 1,
                            "StartingTime": workSchedule[key][0].format('M/D/YYYY h:mm:ss A'),
                            "EndingTime": workSchedule[key][1].format('M/D/YYYY h:mm:ss A'),
                            "ScheduleProperty1": "WorkScheduleP2",
                            "Editable": true
                        })
                    })
                    simioFiles["workSchedule2"] = workSchedule2
                } else {
                    let workSchedule2 = {
                        "ShiftId": 1,
                        "StartingTime": workSchedule[0][0].format('M/D/YYYY h:mm:ss A'),
                        "EndingTime": workSchedule[0][1].format('M/D/YYYY h:mm:ss A'),
                        "ScheduleProperty1": "WorkScheduleP2",
                        "Editable": true
                    }
                    simioFiles["workSchedule2"] = workSchedule2
                }

                let processingTimeAndResources = [ // ProcessingTimesAndResources.csv (editable)
                    {
                        "ObjectInstance": "Assembly2_P2.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top2,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly2_P2.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom2,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly1_P2.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top1,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly1_P2.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom1,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P1",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": motherboard2,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P1",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": 4,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P1',
                        "UI_Editable": false
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P3",
                        "ProcessingTime": "Random.Uniform(1.5,2)",
                        "MinNumberOfWorkers": 6,
                        "NumberOfWorkers": 6,
                        "MaxNumberOfWorkers": 6,
                        "PlantId": 'P2',
                        "UI_Editable": false
                    },
                ]
                processingTimeAndResources.push(...fteNonEditParams, ...assembly1EditParams, ...assembly3EditParams)
                simioFiles["processingTimeandResources"] = processingTimeAndResources
                props.setNewParams(value => { return { ...value, "Assembly 1 - Top Half": top1 } })
                props.setNewParams(value => { return { ...value, "Assembly 1 - Bottom Half": bottom1 } })
                props.setNewParams(value => { return { ...value, "Assembly 2 - Top Half": top2 } })
                props.setNewParams(value => { return { ...value, "Assembly 2 - Bottom Half": bottom2 } })
                props.setNewParams(value => { return { ...value, " Mother Board Inspection": motherboard2 } })

                // Files with no changes
                simioFiles["workSchedule1"] = workSchedule1
                simioFiles["workSchedule3"] = workSchedule3
            } else if (plant === 'P3') {
                if (Object.keys(workSchedule).length > 1) { // WorkSchedule_P3.csv (editable)
                    let workSchedule3 = []
                    Object.keys(workSchedule).map((key, index) => {
                        workSchedule3.push({
                            "ShiftId": 1,
                            "StartingTime": workSchedule[key][0].format('M/D/YYYY h:mm:ss A'),
                            "EndingTime": workSchedule[key][1].format('M/D/YYYY h:mm:ss A'),
                            "ScheduleProperty1": "WorkScheduleP3",
                            "Editable": true
                        })
                    })
                    simioFiles["workSchedule3"] = workSchedule3
                } else {
                    let workSchedule3 = {
                        "ShiftId": 1,
                        "StartingTime": workSchedule[0][0].format('M/D/YYYY h:mm:ss A'),
                        "EndingTime": workSchedule[0][1].format('M/D/YYYY h:mm:ss A'),
                        "ScheduleProperty1": "WorkScheduleP3",
                        "Editable": true
                    }
                    simioFiles["workSchedule3"] = workSchedule3
                }

                let processingTimeAndResources = [ // ProcessingTimeAndResources.csv (editable)
                    {
                        "ObjectInstance": "Assembly1_P3.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top1,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly1_P3.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom1,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly2_P3.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top2,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly2_P3.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom2,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly3_P3.TopHalfAssembly",
                        "ProcessingTime": "Random.Uniform(18,22)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": top3,
                        "MaxNumberOfWorkers": 12,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "Assembly3_P3.BottomHalfAssembly",
                        "ProcessingTime": "Random.Uniform(28,30)",
                        "MinNumberOfWorkers": 2,
                        "NumberOfWorkers": bottom3,
                        "MaxNumberOfWorkers": 8,
                        "PlantId": 'P3',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P1",
                        "ProcessingTime": "Random.Uniform(1.5,2)",
                        "MinNumberOfWorkers": 6,
                        "NumberOfWorkers": motherboard3,
                        "MaxNumberOfWorkers": 6,
                        "PlantId": 'P2',
                        "UI_Editable": true
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P1",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": 4,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P1',
                        "UI_Editable": false
                    },
                    {
                        "ObjectInstance": "MotherBoardInspection_P2",
                        "ProcessingTime": "Random.Uniform(2.2,2.7)",
                        "MinNumberOfWorkers": 4,
                        "NumberOfWorkers": 4,
                        "MaxNumberOfWorkers": 4,
                        "PlantId": 'P2',
                        "UI_Editable": false
                    },
                ]
                processingTimeAndResources.push(...fteNonEditParams, ...assembly1EditParams, ...assembly2EditParams)
                simioFiles["processingTimeandResources"] = processingTimeAndResources
                props.setNewParams(value => { return { ...value, "Assembly 1 - Top Half": top1 } })
                props.setNewParams(value => { return { ...value, "Assembly 1 - Bottom Half": bottom1 } })
                props.setNewParams(value => { return { ...value, "Assembly 2 - Top Half": top2 } })
                props.setNewParams(value => { return { ...value, "Assembly 2 - Bottom Half": bottom2 } })
                props.setNewParams(value => { return { ...value, "Assembly 3 - Top Half": top3 } })
                props.setNewParams(value => { return { ...value, "Assembly 3 - Bottom Half": bottom3 } })
                props.setNewParams(value => { return { ...value, " Mother Board Inspection": motherboard3 } })

                // Files with no changes
                simioFiles["workSchedule1"] = workSchedule1
                simioFiles["workSchedule2"] = workSchedule2
            }

            // Gets baseline files for API submit body
            let fileNames = ["ProcessingTimesAndResources.csv", "ProductionMode.csv", "WorkSchedule_P1.csv", "WorkSchedule_P2.csv", "WorkSchedule_P3.csv"]
            fileNames.forEach((name) => {
                let file = require("./Baseline/" + name)
                Papa.parse(file, {
                    download: true,
                    header: true,
                    complete: function (results) {
                        let data = results.data.slice(0, -1)
                        if (name === "ProductionMode.csv") {
                            if (data[0].IsTableBased === 'True') { // convert string to boolean type
                                data[0].IsTableBased = true
                            } else {
                                data[0].IsTableBased = false
                            }
                            simioFiles["Baseline_" + name.slice(0, -4)] = data[0]
                        } else if (name.includes("WorkSchedule_")) {
                            if (data.length === 1) {
                                simioFiles["Baseline_" + name.slice(0, -4)] = data[0]
                            } else {
                                simioFiles["Baseline_" + name.slice(0, -4)] = data
                            }
                        } else {
                            simioFiles["Baseline_" + name.slice(0, -4)] = data
                        }
                    }
                })
            })

            console.log("SUBMIT BODY:")
            console.log(simioFiles)

            // API call to execute what-if scenario
            axios.post(process.env.REACT_APP_API_URL + "/api/run-exe", simioFiles, { responseType: 'blob' })
                .then(response => {
                    console.log("API RESPONSE:")
                    console.log(response)

                    // Placeholder code for demo, pulling local output files
                    // Papa.parse(require("./Output/BaselineOutputs_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"), {
                    //     download: true,
                    //     header: true,
                    //     complete: function (results) {
                    //         console.log(results.data.slice(0,-1))
                    //         props.setBaselineOutput(results.data.slice(0,-1))
                    //     }
                    // })
                    // Papa.parse(require("./Output/ScenarioOutputs_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"), {
                    //     download: true,
                    //     header: true,
                    //     complete: function (results) {
                    //         console.log(results.data.slice(0,-1))
                    //         props.setSimioOutput(results.data.slice(0,-1))
                    //     }
                    // })
                    // setTimeout(() => {
                    //      props.setLoading(false)
                    //     props.setStep(2)
                    // }, 4000)

                    // Unzip files from API response
                    const unZipFiles = async () => {
                        const zip = new JSZip();
                        const zipContent = await zip.loadAsync(response.data);

                        Object.keys(zipContent.files).forEach(async (fileName) => {
                            const fileData = await zipContent.files[fileName].async('blob');

                            const reader = new FileReader();
                            reader.onload = (event) => {
                                const text = event.target.result;
                                if (fileName === 'SimioOutputs_Exp_Experiment1_Scenario_Baseline_Rep_1.csv') {
                                    // Baseline output
                                    console.log("Unzipped baseline output file:")
                                    console.log(text)
                                    props.setBaselineOutput(text.split("\n").slice(1))
                                } else {
                                    // New Simio output
                                    console.log("Unzipped new scenario output file:")
                                    console.log(text)
                                    props.setSimioOutput(text.split("\n").slice(1))
                                }
                            }
                            reader.readAsText(fileData)
                        })
                        props.setLoading(false)
                        props.setStep(2)
                    }
                    unZipFiles()
                })
                .catch((e) => {
                    console.log(e)
                })
        }
    }

    const handleStartScheduleChange = (key, newTime) => {
        let current = workSchedule[key]
        setWorkSchedule({ ...workSchedule, [key]: [newTime, current[1]] })
    }

    const handleEndScheduleChange = (key, newTime) => {
        let current = workSchedule[key]
        setWorkSchedule({ ...workSchedule, [key]: [current[0], newTime] })
    }

    const removeWorkSchedule = (key, event) => {
        setWorkSchedule(previous => {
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

    console.log(workSchedule)

    return (
        <>
            <Box sx={{ border: "1px solid gray", padding: "10px", borderRadius: "5px", marginTop: '10px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography sx={{ fontSize: "18px", marginTop: "15px", marginLeft: "15px", color: CORE_PURPLE }}>Work Schedule</Typography>
                        {
                            Object.keys(workSchedule).map((key, index) => {
                                return (
                                    <Stack direction="row" spacing={2} sx={{ padding: "15px" }} key={index}>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <TimePicker
                                                value={workSchedule[key][0]}
                                                onChange={(newTime) => handleStartScheduleChange(key, newTime)}
                                                disabled={disableButtons}
                                                sx={{ width: "200px " }}
                                            />
                                        </LocalizationProvider>
                                        <Box sx={{ paddingTop: "20px" }}>
                                            <Typography variant="p">to</Typography>
                                        </Box>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <TimePicker
                                                value={workSchedule[key][1]}
                                                onChange={(newTime) => handleEndScheduleChange(key, newTime)}
                                                disabled={disableButtons}
                                                sx={{ width: "200px" }}
                                            />
                                        </LocalizationProvider>
                                        {
                                            index > 0 ?
                                            <IconButton onClick={(event) => removeWorkSchedule(key, event)} sx={{ width: "50px", height: "50px" }}><RemoveCircleOutlineIcon /></IconButton>
                                            : <></>
                                        }
                                        {
                                            index === Object.keys(workSchedule).length - 1 ?
                                                <IconButton onClick={() => setWorkSchedule({ ...workSchedule, [index + 1]: [dayjs('2024-04-22T08:00:00'), dayjs('2024-04-22T17:00:00')] })} sx={{ width: "50px", height: "50px" }}><AddCircleOutlineIcon /></IconButton>
                                                : <></>
                                        }
                                    </Stack>
                                )
                            })
                        }
                    </Box>
                    <IconButton sx={{ width: "40px", height: "40px" }} disabled={disableButtons} onClick={() => resetValues()}><RestartAltIcon sx={{ width: "30px", height: "30px", color: CORE_PURPLE }} /></IconButton>
                </Box>
                <Divider sx={{ margin: "20px 20px 20px 20px" }}></Divider>
                <Typography sx={{ fontSize: "18px", marginTop: "15px", marginLeft: "15px" }}>Number of Workers per Station</Typography>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ padding: "20px" }}>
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
                    {
                        plant === 'P1' ?
                            <>
                                <Grid item xs={2} sm={4} md={4}>
                                    <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                        <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Motherboard Inspection</Typography>
                                        <Select
                                            value={motherboard1}
                                            id="Motherboard-Inspection-P1"
                                            onChange={(event) => setMotherboard1(event.target.value)}
                                            sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                            disabled={disableButtons}
                                        >
                                            <MenuItem key={0} value={4} sx={{ fontSize: "17px", justifyContent: "center" }}>4</MenuItem>
                                        </Select>
                                    </Stack>
                                </Grid>
                                <Grid item xs={2} sm={4} md={4}>
                                    <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                        <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Top Half</Typography>
                                        <Select
                                            value={top1}
                                            id="assembly1-top"
                                            onChange={(event) => setTop1(event.target.value)}
                                            sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                            disabled={disableButtons}
                                        >
                                            {menuItems(4, 12)}
                                        </Select>
                                    </Stack>
                                </Grid>
                                <Grid item xs={2} sm={4} md={4}>
                                    <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                        <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Bottom Half</Typography>
                                        <Select
                                            value={bottom1}
                                            id="assembly1-bottom"
                                            onChange={(event) => setBottom1(event.target.value)}
                                            sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                            disabled={disableButtons}
                                        >
                                            {menuItems(2, 8)}
                                        </Select>
                                    </Stack>
                                </Grid>
                            </>
                            : plant === 'P2' ?
                                <>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Motherboard Inspection</Typography>
                                            <Select
                                                value={motherboard2}
                                                id="Motherboard-Inspection-P2"
                                                onChange={(event) => setMotherboard2(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                <MenuItem key={0} value={4} sx={{ fontSize: "17px", justifyContent: "center" }}>4</MenuItem>
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Top Half</Typography>
                                            <Select
                                                value={top1}
                                                id="assembly1-top"
                                                onChange={(event) => setTop1(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(4, 12)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Bottom Half</Typography>
                                            <Select
                                                value={bottom1}
                                                id="assembly1-bottom"
                                                onChange={(event) => setBottom1(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(2, 8)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 2 - Top Half</Typography>
                                            <Select
                                                value={top2}
                                                id="assembly2-top"
                                                onChange={(event) => setTop2(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(4, 12)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 2 - Bottom Half</Typography>
                                            <Select
                                                value={bottom2}
                                                id="assembly1-bottom"
                                                onChange={(event) => setBottom2(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(2, 8)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                </>
                                :
                                <>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Motherboard Inspection</Typography>
                                            <Select
                                                value={motherboard3}
                                                id="Motherboard-Inspection-P3"
                                                onChange={(event) => setMotherboard3(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                <MenuItem key={0} value={6} sx={{ fontSize: "17px", justifyContent: "center" }}>6</MenuItem>
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Top Half</Typography>
                                            <Select
                                                value={top1}
                                                id="assembly1-top"
                                                onChange={(event) => setTop1(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(4, 12)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 1 - Bottom Half</Typography>
                                            <Select
                                                value={bottom1}
                                                id="assembly1-bottom"
                                                onChange={(event) => setBottom1(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(2, 8)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 2 - Top Half</Typography>
                                            <Select
                                                value={top2}
                                                id="assembly2-top"
                                                onChange={(event) => setTop2(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(4, 12)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 2 - Bottom Half</Typography>
                                            <Select
                                                value={bottom2}
                                                id="assembly2-bottom"
                                                onChange={(event) => setBottom2(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(2, 8)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 3 - Top Half</Typography>
                                            <Select
                                                value={top3}
                                                id="assembly3-top"
                                                onChange={(event) => setTop3(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(4, 12)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={2} sm={4} md={4}>
                                        <Stack direction="row" spacing={5} sx={{ marginBottom: "20px" }}>
                                            <Typography sx={{ color: CORE_PURPLE, width: "200px", paddingTop: "5px" }}>Assembly 3 - Bottom Half</Typography>
                                            <Select
                                                value={bottom3}
                                                id="assembly3-bottom"
                                                onChange={(event) => setBottom3(event.target.value)}
                                                sx={{ fontSize: "17px", width: "75px", textAlign: "center" }}
                                                disabled={disableButtons}
                                            >
                                                {menuItems(2, 8)}
                                            </Select>
                                        </Stack>
                                    </Grid>
                                </>
                    }
                </Grid>
                {
                    error ?
                        <Typography sx={{ marginLeft: '15px', marginBottom: "20px", marginTop: "20px", color: 'red' }}>Please select a value for each input parameter above</Typography>
                        : <></>
                }
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
                <Button variant="contained" size="large" className={classes.button} disabled={disableButtons} onClick={() => navigate("/whatIfScenarios")}>Back</Button>
                <Button variant="contained" size="large" className={classes.button} disabled={disableButtons} onClick={() => handleGenerate()}>Generate</Button>
            </Box>
        </>
    );
}

export default FtesParamInput;