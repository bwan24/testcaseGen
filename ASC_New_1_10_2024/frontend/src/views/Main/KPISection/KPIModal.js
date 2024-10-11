import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import {
    Typography,
    Box,
    IconButton,
    Stack,
    Table,
    TableContainer,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Select,
    FormControl,
    MenuItem
} from "@mui/material";
import { CORE_PURPLE_2 } from "../../../Constants";
import CloseIcon from '@mui/icons-material/Close';
import { LineChart } from "@mui/x-charts/LineChart";
import { BarChart } from '@mui/x-charts/BarChart';
import dayjs from "dayjs";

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
})

function KPIModal(props) {
    const classes = useStyles();
    let modalValue = props.modalValue
    let [graphType, setGraphType] = useState(props.modalValue.graph)
    let [plantFilter, setPlantFilter] = useState("all")

    const handleGraphChange = (event) => {
        setGraphType(event.target.value)
    }

    const handlePlantFiler = (event) => {
        setPlantFilter(event.target.value)
    }

    const filterGraphData = () => {
        if (plantFilter === "all") {
            return [{ data: modalValue.data.yAxis.plant1, label: 'Plant 1' }, { data: modalValue.data.yAxis.plant2, label: "Plant 2" }, { data: modalValue.data.yAxis.plant3, label: "Plant 3" }]
        } else if (plantFilter === "1") {
            return [{ data: modalValue.data.yAxis.plant1, label: 'Plant 1' }]
        } else if (plantFilter === "2") {
            return [{ data: modalValue.data.yAxis.plant2, label: "Plant 2" }]
        } else {
            return [{ data: modalValue.data.yAxis.plant3, label: "Plant 3" }]
        }
    }

    const getGraph = () => {
        if (graphType === 'line') {
            if (!modalValue.data.yAxis.length) {
                return (
                    <>
                        <Box sx={{ display: 'flex', justifyContent: 'right', paddingRight: '30px', height: "40px" }}>
                            <Typography sx={{ paddingTop: "8px", fontWeight: 'bold', marginRight: "10px" }}>Plant:</Typography>
                            <FormControl>
                                <Select
                                    id="plantFilter"
                                    value={plantFilter}
                                    onChange={(event) => handlePlantFiler(event)}
                                    sx={{ width: "200px", height: "40px", marginBottom: "20px" }}
                                >
                                    <MenuItem key={0} value="all">All</MenuItem>
                                    <MenuItem key={1} value="1">Plant 1</MenuItem>
                                    <MenuItem key={2} value="2">Plant 2</MenuItem>
                                    <MenuItem key={3} value="3">Plant 3</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                        <LineChart skipAnimation
                            sx={{ padding: '5px' }}
                            xAxis={[{ data: modalValue.data.xAxis.map(date => dayjs(date, 'M/D/YYYY').toDate()), scaleType: "time", valueFormatter: (date) => dayjs(date).format("MM-DD"), tickLabelStyle: { fontSize: 15 } }]}
                            series={filterGraphData()}
                            height={500}
                            yAxis={[{ tickLabelStyle: { fontSize: 15 } }]}
                            // axisHighlight={{ x: 'none', y: 'none' }}
                            colors={['#a100ff', '#0672CB', '#460073']}
                            slotProps={{
                                legend: {
                                    position: { vertical: 'bottom', horizontal: 'middle' },
                                    padding: -4
                                }
                            }}
                        />
                    </>
                )
            }
            return (
                <LineChart skipAnimation
                    sx={{ padding: '5px' }}
                    xAxis={[{ data: modalValue.data.xAxis.map(date => dayjs(date, 'M/D/YYYY H:mm:ss').toDate()), scaleType: "time", valueFormatter: (date) => dayjs(date).format("MM-DD H:mm"), tickLabelStyle: { fontSize: 15 } }]}
                    series={[{ data: modalValue.data.yAxis }]}
                    height={500}
                    yAxis={[{ tickLabelStyle: { fontSize: 15 } }]}
                    // axisHighlight={{ x: 'none', y: 'none' }}
                    colors={['#a100ff']}
                />
            )

        } else if (graphType === 'bar') {
            if (!modalValue.data.yAxis.length) {
                return (
                    <>
                        <Box sx={{ display: 'flex', justifyContent: 'right', paddingRight: '30px', height: "40px" }}>
                            <Typography sx={{ paddingTop: "8px", fontWeight: 'bold', marginRight: "10px" }}>Plant:</Typography>
                            <FormControl>
                                <Select
                                    id="plantFilter"
                                    value={plantFilter}
                                    onChange={(event) => handlePlantFiler(event)}
                                    sx={{ width: "200px", height: "40px", marginBottom: "20px" }}
                                >
                                    <MenuItem key={0} value="all">All</MenuItem>
                                    <MenuItem key={1} value="1">Plant 1</MenuItem>
                                    <MenuItem key={2} value="2">Plant 2</MenuItem>
                                    <MenuItem key={3} value="3">Plant 3</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                        <BarChart skipAnimation
                            sx={{ padding: "5px" }}
                            xAxis={[{ data: modalValue.data.xAxis.map(date => dayjs(date, 'M/D/YYYY').toDate()), scaleType: "band", valueFormatter: (date) => dayjs(date).format("MM-DD"), tickLabelStyle: { fontSize: 15 } }]}
                            series={filterGraphData()}
                            height={400}
                            // axisHighlight={{ x: 'none', y: 'none' }}
                            yAxis={[{ tickLabelStyle: { fontSize: 15 } }]}
                            colors={['#be82ff', '#a055f5', '#c8b3ff']}
                            slotProps={{
                                legend: {
                                    position: { vertical: 'bottom', horizontal: 'middle' },
                                    padding: -4
                                }
                            }}
                        />
                    </>
                )
            }
            return (
                <BarChart skipAnimation
                    sx={{ padding: "5px" }}
                    xAxis={[{ data: modalValue.data.xAxis.map(date => dayjs(date, 'M/D/YYYY H:mm:ss').toDate()), scaleType: "band", valueFormatter: (date) => dayjs(date).format("MM-DD H:mm"), tickLabelStyle: { fontSize: 15 } }]}
                    series={[{ data: modalValue.data.yAxis }]}
                    height={400}
                    // axisHighlight={{ x: 'none', y: 'none' }}
                    yAxis={[{ tickLabelStyle: { fontSize: 15 } }]}
                    colors={['#be82ff']}

                />
            )
        } else { // Table View
            if (!modalValue.data.yAxis.length) {
                return (
                    <TableContainer sx={{ width: "95%", paddingLeft: '20px', height: "400px" }}>
                        <Table stickyHeader>
                            <TableHead className={classes.tableHeader}>
                                <TableRow>
                                    <TableCell>Datetime</TableCell>
                                    <TableCell>Plant 1</TableCell>
                                    <TableCell>Plant 2</TableCell>
                                    <TableCell>Plant 3</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className={classes.tableBody}>
                                {
                                    modalValue.data.xAxis.map((row, index) => {
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{dayjs(row).format("MM-DD H:mm:ss")}</TableCell>
                                                <TableCell>{modalValue.data.yAxis.plant1[index]}</TableCell>
                                                <TableCell>{modalValue.data.yAxis.plant2[index]}</TableCell>
                                                <TableCell>{modalValue.data.yAxis.plant3[index]}</TableCell>
                                            </TableRow>
                                        )
                                    })
                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
                )
            }
            return (
                <TableContainer sx={{ width: "95%", paddingLeft: '20px', height: "400px" }}>
                    <Table stickyHeader>
                        <TableHead className={classes.tableHeader}>
                            <TableRow>
                                <TableCell>Datetime</TableCell>
                                <TableCell>Cost</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody className={classes.tableBody}>
                            {
                                modalValue.data.xAxis.map((row, index) => {
                                    return (
                                        <TableRow key={index}>
                                            <TableCell>{dayjs(row).format("MM-DD H:mm:ss")}</TableCell>
                                            <TableCell>{modalValue.data.yAxis[index]}</TableCell>
                                        </TableRow>
                                    )
                                })
                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            )
        }
    }

    console.log(Object.entries(modalValue.data))

    return (
        <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', padding: "20px 20px 0px 20px" }}>
                <Box>
                    <Typography sx={{ color: CORE_PURPLE_2, fontWeight: 'bold', fontSize: "30px" }}>{modalValue.kpi}</Typography>
                </Box>
                <IconButton sx={{ height: "35px", width: "35px" }} onClick={() => props.handleModalClose()}><CloseIcon /></IconButton>
            </Box>
            {
                graphType ?
                    <>
                        <Stack direction="row" spacing={1} sx={{ padding: "20px 0px 0px 20px" }}>
                            <Typography sx={{ paddingTop: "12px", fontWeight: 'bold' }}>View:</Typography>
                            <FormControl>
                                <Select
                                    id="graphType"
                                    value={graphType}
                                    onChange={handleGraphChange}
                                    sx={{ width: "200px", height: "50px", marginBottom: "20px" }}
                                >
                                    <MenuItem key={0} value="line">Line Graph</MenuItem>
                                    <MenuItem key={1} value="bar">Bar Graph</MenuItem>
                                    <MenuItem key={2} value="table">Table</MenuItem>
                                </Select>
                            </FormControl>
                        </Stack>
                        {getGraph()}
                    </>
                    :
                    <TableContainer sx={{ width: "95%", paddingLeft: '20px', height: "400px", padding: "20px 0px 0px 20px"  }}>
                        <Table>
                            <TableBody className={classes.tableBody}>
                                {
                                    Object.entries(modalValue.data).map((row, index) => {
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>{row[0]}</TableCell>
                                                <TableCell>{row[1]}</TableCell>
                                            </TableRow>
                                        )
                                    })
                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
            }
        </>
    );
}

export default KPIModal;