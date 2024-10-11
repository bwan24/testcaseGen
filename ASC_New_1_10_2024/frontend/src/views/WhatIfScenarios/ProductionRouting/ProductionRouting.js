import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
	Typography,
	Box,
	FormControlLabel,
	Button,
	CircularProgress,
	Backdrop,
	Tab,
	Tabs,
	Table,
	TableBody,
	TableCell,
	TableRow,
	Radio,
	RadioGroup,
	TableContainer,
	TableHead,
	FormControl,
	Alert
} from "@mui/material";
import { CORE_PURPLE_2, CORE_PURPLE, LIGHT_GRAY } from "../../../Constants";
import PropTypes from 'prop-types';
import Papa from 'papaparse'
import ProductionRoutingOutput from "./ProductionRoutingOutput";
import JSZip from "jszip";
import CheckIcon from '@mui/icons-material/Check';

const useStyles = createUseStyles({
	container: {
		backgroundColor: 'white',
		padding: "25px",
		marginTop: "20px",
		boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;",
		marginLeft: "25px",
		marginRight: "25px",
	},
	inputContainer: {
		border: "1px solid gray",
		borderRadius: "5px",
		padding: "30px",
		boxShadow: "2px 4px 12px #00000014",
		marginTop: "20px",
		width: "80%",
	},
	description: {
		marginLeft: "30px",
		color: CORE_PURPLE_2,
		fontStyle: 'italic'
	},
	button: {
		backgroundColor: CORE_PURPLE,
		'&.MuiButtonBase-root:hover': {
			backgroundColor: CORE_PURPLE
		}
	},
	accordion: {
		marginTop: '20px',
		backgroundColor: LIGHT_GRAY,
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
	toolBar: {
		minHeight: "50px",
		display: 'flex',
		justifyContent: 'center',
		backgroundColor: "#f2f2f2",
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
	},
	alert: {
		marginTop: "20px",
		backgroundColor: "#b3e6b3",
		fontWeight: 'bold'
	},
})

function ProductionRouting() {
	const classes = useStyles();
	const navigate = useNavigate()
	const [step, setStep] = useState(1)
	const [loading, setLoading] = useState(false)
	const [outputs, setOutputs] = useState({})
	const [baseline, setBaseline] = useState({})
	const [tabValue, setTabValue] = useState(0)
	const [transportMode, setTransportMode] = useState('')
	const [error, setError] = useState(false)
	const [saveResults, setSaveResults] = useState(false)
	const [baselineFiles, setBaselineFiles] = useState({
		"alernativeDistributionMode": {
			"IsAllowed": false
		},
		"productionReroutingMode": {
			"IsAllowed": false
		},
		"stockTransferMode": {
			"IsAllowed": false
		}
	})

	useEffect(() => {
		const parseCSV = async () => {
			let altDistribution = require('./Baseline/AlternativeDistributionMode.csv')
			Papa.parse(altDistribution, {
				download: true,
				complete: function (results) {
					if (results.data[1][0] === 'True') {
						setTransportMode("altDistribution")
						setBaselineFiles({
							"alernativeDistributionMode": {
								"IsAllowed": true
							},
							"productionReroutingMode": {
								"IsAllowed": false
							},
							"stockTransferMode": {
								"IsAllowed": false
							}
						})
					}
				}
			})
			let rerouting = require('./Baseline/ProductionReroutingMode.csv')
			Papa.parse(rerouting, {
				download: true,
				complete: function (results) {
					if (results.data[1][0] === 'True') {
						setTransportMode("productionRouting")
						setBaselineFiles({
							"alernativeDistributionMode": {
								"IsAllowed": false
							},
							"productionReroutingMode": {
								"IsAllowed": true
							},
							"stockTransferMode": {
								"IsAllowed": false
							}
						})
					}
				}
			})
			let stock = require('./Baseline/StockTransferMode.csv')
			Papa.parse(stock, {
				download: true,
				complete: function (results) {
					if (results.data[1][0] === 'True') {
						setTransportMode("stockTransfer")
						setBaselineFiles({
							"alernativeDistributionMode": {
								"IsAllowed": false
							},
							"productionReroutingMode": {
								"IsAllowed": false
							},
							"stockTransferMode": {
								"IsAllowed": true
							}
						})
					}
				}
			})
		}
		parseCSV()
	}, [])


	const handleTabChange = (event, newValue) => {
		setTabValue(newValue);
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

	const handleGenerate = () => {
		if (!transportMode) {
			setError(true)
		} else {
			setLoading(true)
			setError(false)
			// New params from user input, sending as JSON object
			let simioFiles = { "newInputParams": {}, "baselineParams": baselineFiles }

			if (transportMode === "productionRouting") {
				let alernativeDistributionMode = { "IsAllowed": false }
				let productionReroutingMode = { "IsAllowed": true }
				let stockTransferMode = { "IsAllowed": false }
				simioFiles.newInputParams["alernativeDistributionMode"] = alernativeDistributionMode
				simioFiles.newInputParams["productionReroutingMode"] = productionReroutingMode
				simioFiles.newInputParams["stockTransferMode"] = stockTransferMode
			} else if (transportMode === "stockTransfer") {
				let alernativeDistributionMode = { "IsAllowed": false }
				let productionReroutingMode = { "IsAllowed": false }
				let stockTransferMode = { "IsAllowed": true }
				simioFiles.newInputParams["alernativeDistributionMode"] = alernativeDistributionMode
				simioFiles.newInputParams["productionReroutingMode"] = productionReroutingMode
				simioFiles.newInputParams["stockTransferMode"] = stockTransferMode
			} else { // alternative mode is selected
				let alernativeDistributionMode = { "IsAllowed": true }
				let productionReroutingMode = { "IsAllowed": false }
				let stockTransferMode = { "IsAllowed": false }
				simioFiles.newInputParams["alernativeDistributionMode"] = alernativeDistributionMode
				simioFiles.newInputParams["productionReroutingMode"] = productionReroutingMode
				simioFiles.newInputParams["stockTransferMode"] = stockTransferMode
			}

			console.log("SUBMIT BODY:")
			console.log(simioFiles)

			axios.post(process.env.REACT_APP_API_URL + "/api/logistics", simioFiles, { responseType: 'blob' })
				.then(response => {
					console.log("API RESPONSE:")
					console.log(response)

					// Unzip files from API response
					const unZipFiles = async () => {
						const zip = new JSZip();
						const zipContent = await zip.loadAsync(response.data);

						Object.keys(zipContent.files).forEach(async (fileName) => {
							const fileData = await zipContent.files[fileName].async('blob');

							const reader = new FileReader();
							reader.onload = (event) => {
								const text = event.target.result;
								// if (fileName === 'ProductionRoutingBaseline.csv') {
								if (fileName === 'SimioOutputs_baseline_Exp_Experiment1_Scenario_Baseline_Rep_1.csv') {

									let results = text.split("\n").slice(1)

									let plant1 = results.filter(val => val.includes("FC001"))
									let plant1Fte = plant1.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant1 = plant1.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))

									let plant2 = results.filter(val => val.includes("FC002"));
									let plant2Fte = plant2.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant2 = plant2.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))


									let plant3 = results.filter(val => val.includes("FC003"));
									let plant3Fte = plant3.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant3 = plant3.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))

									let dc1 = results.filter(val => val.includes("DC1"));
									let dc2 = results.filter(val => val.includes("DC2"));
									let dc3 = results.filter(val => val.includes("DC3"));

									let transportCost = results.filter(val => val.includes("Total Transport Cost"))
									let logisticsTime = results.filter(val => val.includes("Logistics Cycle Time "))


									setOutputs({
										...outputs,
										plant1: plant1,
										plant1Fte: plant1Fte,
										plant2: plant2,
										plant2Fte: plant2Fte,
										plant3: plant3,
										plant3Fte: plant3Fte,
										dc1: dc1,
										dc2: dc2,
										dc3: dc3,
										general: transportCost.concat(logisticsTime)
									});

								} else {
									let results = text.split("\n").slice(1)

									let plant1 = results.filter(val => val.includes("FC001"))
									let plant1Fte = plant1.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant1 = plant1.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))

									let plant2 = results.filter(val => val.includes("FC002"));
									let plant2Fte = plant2.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant2 = plant2.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))


									let plant3 = results.filter(val => val.includes("FC003"));
									let plant3Fte = plant3.filter(val => val.includes("Total FG Produced") || val.includes("Total Working Hours") || val.includes("Total Labor Cost") || val.includes("Total Raw Material Cost") || val.includes("Capex"))
									plant3 = plant3.filter(val => !val.includes("Total FG Produced") || !val.includes("Total Working Hours") || !val.includes("Total Labor Cost") || !val.includes("Total Raw Material Cost") || !val.includes("Capex"))

									let dc1 = results.filter(val => val.includes("DC1"));
									let dc2 = results.filter(val => val.includes("DC2"));
									let dc3 = results.filter(val => val.includes("DC3"));

									let transportCost = results.filter(val => val.includes("Total Transport Cost"))
									let logisticsTime = results.filter(val => val.includes("Logistics Cycle Time "))

									setBaseline({
										...baseline,
										plant1: plant1,
										plant1Fte: plant1Fte,
										plant2: plant2,
										plant2Fte: plant2Fte,
										plant3: plant3,
										plant3Fte: plant3Fte,
										dc1: dc1,
										dc2: dc2,
										dc3: dc3,
										general: transportCost.concat(logisticsTime)
									});
								}
							}
							reader.readAsText(fileData)
						})
					}
					unZipFiles()
						.then(() => {
							setTimeout(() => {
								setLoading(false)
								setStep(2)
							}, 5000)
						})
				})
				.catch((e) => {
					console.log(e)
				})
		}
	}

	function a11yProps(index) {
		return {
			id: `simple-tab-${index}`,
			'aria-controls': `simple-tabpanel-${index}`,
		};
	}

	const handleRadioChange = (event) => {
		setTransportMode(event.target.value)
	}

	const handleSaveResults = () => {
		axios.post(process.env.REACT_APP_API_URL + "/api/save-transport", { responseType: 'blob' })
			.then(response => {
				console.log("SAVE FILE API RESPONSE:")
				console.log(response)
				setSaveResults(true)
			})
			.catch((e) => {
				console.log(e)
			})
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
						<Typography variant="h5" sx={{ fontWeight: 'bold' }}>Transport/Logistics Model: Schedule Adjustments</Typography>
						<Typography>This set of scenarios allows you to adjust parameters related to transporting goods to meet demands and view correlated outputs.</Typography>
					</Box>
					{
						step === 2 ?
							<Box>
								<Button variant="contained" className={classes.button} sx={{ marginRight: "20px", marginBottom: '20px' }} onClick={() => handleSaveResults()}>Save Results</Button>
								<Button variant="contained" className={classes.button} sx={{ marginBottom: "20px" }} onClick={() => navigate("/whatifScenarios")}>Run a New Scenario</Button>
							</Box>
							: <></>
					}
				</Box>
				<Box sx={{ marginTop: "20px" }}>
					{
						step === 1 ?
							<Box sx={{ padding: "0px 25px 0px 25px" }}>
								<Typography variant="h6" sx={{ fontWeight: 'bold', color: CORE_PURPLE_2 }}>Transport Mode</Typography>
								<Typography sx={{ width: "100%" }}>Pick the type of transportation mode you'd like to apply. Initial selections displayed are from the latest saved simulation.</Typography>
								<FormControl>
									<RadioGroup sx={{ marginTop: "10px" }} onChange={handleRadioChange} value={transportMode}>
										<FormControlLabel value="productionRouting" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Production Rerouting Mode</Typography>} />
										<Typography className={classes.description}>If selected, the model will send the finished goods to the distribution center that has the greatest number of backorders.</Typography>
										<FormControlLabel value="stockTransfer" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Stock Transfer Mode</Typography>} />
										<Typography className={classes.description}>If selected and the assigned distribution center does not have enough stock, the model will do a stock transfer from another distribution center.</Typography>
										<FormControlLabel value="altDistribution" control={<Radio disabled={loading} />} label={<Typography sx={{ fontWeight: 'bold' }}>Alternative Distribution Mode</Typography>} />
										<Typography className={classes.description}>If selected and the assigned distribution center does not have enough stock, the model will fulfill the sales orders directly from the distribution center that has it.</Typography>
									</RadioGroup>
								</FormControl>
								{
									error ?
										<Typography sx={{ color: 'red', marginTop: "20px" }}>Select a transport mode from above to continue</Typography>
										: <></>
								}
								<Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
									<Button variant="contained" size="large" disabled={loading} className={classes.button} onClick={() => navigate("/whatifScenarios")}>Back</Button>
									<Button variant="contained" disabled={loading} className={classes.button} onClick={() => handleGenerate()}>Generate</Button>
								</Box>
							</Box>
							: // screen to dispaly output
							<>
								{
									saveResults ?
										<Alert icon={<CheckIcon />} severity="success" className={classes.alert}>Results Successfully Saved as New Baseline</Alert>
										: <></>
								}
								<Box sx={{ borderBottom: 1, borderColor: 'divider', marginTop: "20px" }}>
									<Tabs value={tabValue} onChange={handleTabChange}>
										<Tab label="Output" {...a11yProps(0)} />
										<Tab label="Parameters" {...a11yProps(1)} />
									</Tabs>
								</Box>
								<CustomTabPanel value={tabValue} index={0}>
									{
										Object.keys(outputs).length > 0 ? (
											<ProductionRoutingOutput outputs={outputs} baseline={baseline} />
										) : <></>
									}
								</CustomTabPanel>
								<CustomTabPanel value={tabValue} index={1}>
									<TableContainer sx={{ marginTop: "10px" }}>
										<Table sx={{ backgroundColor: LIGHT_GRAY }}>
											<TableHead className={classes.tableHeader}>
												<TableRow>
													<TableCell width="40%">Transport Mode</TableCell>
													<TableCell width="30%">Baseline</TableCell>
													<TableCell sx={{ fontWeight: 'bold' }}>New Scenario</TableCell>
												</TableRow>
											</TableHead>
											<TableBody className={classes.tableBody}>
												<TableRow>
													<TableCell>Production Rerouting</TableCell>
													<TableCell>{baselineFiles["productionReroutingMode"].IsAllowed.toString().charAt(0).toUpperCase() + baselineFiles["productionReroutingMode"].IsAllowed.toString().slice(1)}</TableCell>
													{
														transportMode === "productionRouting" ?
															<TableCell className={classes.outputChange}>True</TableCell>
															: <TableCell className={classes.newScenario}>False</TableCell>
													}
												</TableRow>
												<TableRow>
													<TableCell>Stock Transfer</TableCell>
													<TableCell>{baselineFiles["stockTransferMode"].IsAllowed.toString().charAt(0).toUpperCase() + baselineFiles["stockTransferMode"].IsAllowed.toString().slice(1)}</TableCell>
													{
														transportMode === "stockTransfer" ?
															<TableCell className={classes.outputChange}>True</TableCell>
															: <TableCell className={classes.newScenario}>False</TableCell>
													}
												</TableRow>
												<TableRow>
													<TableCell>Alternative Distribution</TableCell>
													<TableCell>{baselineFiles["alernativeDistributionMode"].IsAllowed.toString().charAt(0).toUpperCase() + baselineFiles["alernativeDistributionMode"].IsAllowed.toString().slice(1)}</TableCell>
													{
														transportMode === "altDistribution" ?
															<TableCell className={classes.outputChange}>True</TableCell>
															: <TableCell className={classes.newScenario}>False</TableCell>
													}
												</TableRow>
											</TableBody>
										</Table>
									</TableContainer>
								</CustomTabPanel>
							</>
					}
				</Box>
			</Box>
		</>
	);
}

export default ProductionRouting;