import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Modal,
    IconButton,
    FormGroup,
    FormControlLabel,
    Checkbox,
    RadioGroup,
    Radio,
    FormControl,
    FormHelperText,
    Button
} from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import dayjs from "dayjs";
import { CORE_PURPLE_2, HOVER_COLOR, CORE_PURPLE } from "../../../Constants";
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseIcon from '@mui/icons-material/Close';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import KPIModal from "./KPIModal";

const useStyles = createUseStyles({
    container: {
        padding: "0px 30px 30px 30px",
        height: "50%",
    },
    kpiValue: {
        fontSize: "35px",
        color: CORE_PURPLE_2,
        fontWeight: 'bold'
    },
    modal: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: "60%",
        height: "fit-content",
        boxShadow: 24,
        backgroundColor: 'white',
        padding: "15px",
    },
    editModal: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: "60%",
        boxShadow: 24,
        backgroundColor: 'white',
        padding: "15px",
        overflow: 'scroll',
        height: "650px"
    },
    title: {
        color: 'white',
        marginBottom: "10px",
        fontWeight: 'bold'
    },
    card: {
        "&:hover": {
            backgroundColor: HOVER_COLOR,
            cursor: 'pointer',
            transform: "scale3d(1.01,1.01,1.01)",
            boxShadow: "2px 4px 16px #00000029"
        },
        // "&:active": {}
    },
    iconButton: {
        marginLeft: '10px',
        backgroundColor: '#8c8c8c',
        "&:hover": {
            backgroundColor: '#8c8c8c',
        },
    },
    button: {
        backgroundColor: CORE_PURPLE,
        color: 'white',
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        },
        '&.MuiButton-root.Mui-disabled': {
            backgroundColor: 'gray',
        }
    },
})

function OverviewKPI() {
    const classes = useStyles();
    const [modalOpen, setModalOpen] = useState(false)
    const [modalValue, setModalValue] = useState()
    const [editModalOpen, setEditModalOpen] = useState(false)
    const [testKpiValue, setTestKpiValue] = useState()
    const [displayKpis, setDisplayKpis] = useState()

    // API call to retrieve values from backend
    useEffect(() => {
        axios.get(process.env.REACT_APP_API_URL + "/api/kpis")
            .then(response => {
                console.log("KPI Response:")
                console.log(response)
                setTestKpiValue(response.data)
                setDisplayKpis(response.data)
            })
            .catch((e) => [
                console.log(e)
            ])
    }, [])

    let error = false
    if (testKpiValue) {
        error = (testKpiValue.map(({ selected }) => selected).filter((value) => value === true).length <= 1) || (testKpiValue.map(({ selected }) => selected).filter((value) => value === true).length > 4)
    }

    const handleModalClose = () => {
        setModalOpen(false)
    }

    const handleModalOpen = (kpi) => {
        setModalValue(kpi)
        console.log(modalValue)
        setModalOpen(true)
    }

    const handleEditModalClose = () => {
        if (error) {
            setEditModalOpen(true)
        } else {
            setEditModalOpen(false)
        }
    }

    // Handles checkboxes for what KPIs to display
    const handleKpiChange = (event) => {
        let updatedList = testKpiValue.map(item => {
            if (item.kpi === event.target.value) {
                return { ...item, "selected": event.target.checked }
            }
            return item
        })
        setTestKpiValue(updatedList)
    }

    const handleSaveButton = (event) => {
        setDisplayKpis(testKpiValue)
        setEditModalOpen(false)
    }

    return (
        <>
            <Box className={classes.container}>
                <Typography variant="h4" className={classes.title}>KPI Summary<IconButton className={classes.iconButton} onClick={() => setEditModalOpen(true)}><ModeEditIcon sx={{ width: "25px", height: "25px", color: 'white' }} /></IconButton></Typography>
                <Typography sx={{ fontSize: "15px", marginBottom: "20px", color: "white" }}>Last Updated: {dayjs().format('MM-DD-YYYY')} 5:00 AM</Typography>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Grid container spacing={2}>
                            {
                                displayKpis && displayKpis.map((kpi, index) => {
                                    return kpi.selected ?
                                        (
                                            <Grid item xs={6} key={index}>
                                                <Card className={classes.card} onClick={() => handleModalOpen(kpi)}>
                                                    <CardContent sx={{ paddingLeft: "5%", paddingTop: "0px", paddingRight: "0px" }}>
                                                        <Box sx={{ display: 'flex', justifyContent: 'right' }}>
                                                            <IconButton><OpenInFullIcon sx={{ width: "20px", height: "20px" }} /></IconButton>
                                                        </Box>
                                                        <Box>
                                                            {
                                                                kpi.graph ?
                                                                    kpi.kpi.includes("Cost") ?
                                                                        <Typography className={classes.kpiValue}>${kpi.average} <span style={{ fontSize: "12px", fontWeight: 'normal', color: '#696363' }}>Last 30 days</span></Typography>
                                                                        : kpi.kpi.includes("Time") ?
                                                                            <Typography className={classes.kpiValue}>{kpi.average} hrs <span style={{ fontSize: "12px", fontWeight: 'normal', color: '#696363' }}>Last 30 days</span></Typography>
                                                                            : kpi.kpi.includes("Utilization") ?
                                                                                <Typography className={classes.kpiValue}>{kpi.average}% <span style={{ fontSize: "12px", fontWeight: 'normal', color: '#696363' }}>Last 30 days</span></Typography>
                                                                                : <Typography className={classes.kpiValue}>{kpi.average} <span style={{ fontSize: "12px", fontWeight: 'normal', color: '#696363' }}>Last 30 days</span></Typography>

                                                                    :
                                                                    kpi.kpi.includes("Cost") ?
                                                                        <Typography className={classes.kpiValue}>${kpi.average}</Typography>
                                                                        : kpi.kpi.includes("Time") ?
                                                                            <Typography className={classes.kpiValue}>{kpi.average} hrs</Typography>
                                                                            : kpi.kpi.includes("Utilization") ?
                                                                                <Typography className={classes.kpiValue}>{kpi.average}%</Typography>
                                                                                : <Typography className={classes.kpiValue}>{kpi.average}</Typography>

                                                            }
                                                            <Typography sx={{ fontSize: "20px" }}>{kpi.kpi}</Typography>
                                                        </Box>
                                                    </CardContent>
                                                </Card>
                                            </Grid>
                                        )
                                        : <React.Fragment key={index} />
                                })
                            }
                        </Grid>
                    </Grid>
                    <Grid item xs={6}>
                        <Card className={classes.card}>
                            <CardContent sx={{ paddingTop: "0px", paddingRight: "0px" }}>
                                <Box sx={{ display: 'flex', justifyContent: 'right' }}>
                                    <IconButton><OpenInFullIcon sx={{ width: "20px", height: "20px" }} /></IconButton>
                                </Box>
                                <Typography sx={{ fontSize: "20px", color: CORE_PURPLE_2 }}>Weekly Shipments per Plant</Typography>
                                <Typography sx={{ fontSize: "12px", marginBottom: "20px", color: "#696363" }}>{dayjs().format('MM-DD-YYYY')} to {dayjs().add(7, 'day').format('MM-DD-YYYY')}</Typography>
                                <BarChart skipAnimation
                                    xAxis={[{ scaleType: 'band', data: ['Plant 1', 'Plant 2', 'Plant 3', 'Plant 4', 'Plant 5', 'Plant 6'] }]}
                                    series={[{ data: [390, 100, 149, 394, 204, 308], label: "Orders to Ship" }, { data: [90, 20, 100, 70, 14, 90], label: "Overdue Shippments" }]}
                                    height={175}
                                    slotProps={{
                                        legend: {
                                            position: { vertical: 'bottom', horizontal: 'middle' },
                                            padding: -4
                                        }
                                    }}
                                    colors={['#be82ff', '#a055f5']}
                                    axisHighlight={{ x: 'none', y: 'none' }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
                {/* Pop up to view KPI details when clicked */}
                {
                    modalValue ?
                        <Modal open={modalOpen} onClose={handleModalClose}>
                            <Box className={classes.modal}>
                                <KPIModal modalValue={modalValue} handleModalClose={handleModalClose} />
                            </Box>
                        </Modal>
                        : <></>
                }
                {/* Pop up to edit KPIs to view */}
                {
                    editModalOpen ?
                        <Modal open={editModalOpen} onClose={handleEditModalClose}>
                            <Box className={classes.editModal}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', padding: "20px 20px 0px 20px" }}>
                                    <Box>
                                        <Typography sx={{ color: CORE_PURPLE_2, fontWeight: 'bold', fontSize: "30px" }}>Edit KPI Summary View</Typography>
                                        <Typography sx={{ marginTop: "15px", fontWeight: 'bold' }}>Select two to four KPI values to view on the main page</Typography>
                                        <Typography sx={{ fontSize: "14px", fontStyle: 'italic', marginBottom: "10px" }}>*Additional data views available</Typography>
                                        {
                                            error ?
                                                <FormHelperText sx={{ color: 'red', fontSize: '15px' }}>Please select two to four KPIs</FormHelperText>
                                                : <></>
                                        }
                                        <FormControl
                                            required
                                        >
                                            <FormGroup>
                                                <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                                                    {
                                                        testKpiValue.map((kpi, index) => {
                                                            return (
                                                                <Grid item xs={6}>
                                                                    {
                                                                        kpi.graph ?
                                                                            <FormControlLabel key={index} control={<Checkbox checked={kpi.selected} onChange={handleKpiChange} value={kpi.kpi} />} label={<Typography>{kpi.kpi}*</Typography>} />
                                                                            : <FormControlLabel key={index} control={<Checkbox checked={kpi.selected} onChange={handleKpiChange} value={kpi.kpi} />} label={kpi.kpi} />
                                                                    }
                                                                </Grid>
                                                            )
                                                        })
                                                    }
                                                </Grid>
                                            </FormGroup>
                                        </FormControl>
                                        <Typography sx={{ marginTop: "30px", fontWeight: 'bold' }}>Select a graph view</Typography>
                                        <FormControl sx={{ marginBottom: "20px" }}>
                                            <RadioGroup>
                                                <FormControlLabel value="Weekly Shippments per Plant" control={<Radio checked={true} />} label="Weekly Shippments per Plant" />
                                            </RadioGroup>
                                        </FormControl>
                                    </Box>
                                    <IconButton sx={{ height: "35px", width: "35px" }} onClick={() => handleEditModalClose()}><CloseIcon /></IconButton>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'right', padding: "15px" }}>
                                    <Button className={classes.button} onClick={() => handleSaveButton()} disabled={error}>Save</Button>
                                </Box>
                            </Box>
                        </Modal>
                        : <></>
                }
            </Box>
        </>
    );
}

export default OverviewKPI;