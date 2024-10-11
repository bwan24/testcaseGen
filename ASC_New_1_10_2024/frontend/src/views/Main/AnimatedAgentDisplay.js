import React from "react";
import { createUseStyles } from "react-jss";
import {
	Typography,
	Box,
	Stack,
	Avatar,
	Accordion,
	AccordionSummary,
	AccordionDetails,
} from "@mui/material";
import Delayed from "./Delayed";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SqlCodeDisplay from "./SqlCodeDisplay";

const useStyles = createUseStyles({
	agentContainer: {
		width: "50%",
		height: 'inherit',
		border: "1px solid gray",
		borderRadius: "5px",
		padding: "20px",
		overflowX: 'hidden',
		'&::-webkit-scrollbar': {
			display: 'none'
		},
		backgroundColor: 'white',
		boxShadow: "2px 4px 12px #00000014"
	},
	boldText: {
		fontWeight: 'bold',
		marginTop: "20px",
	},
})


function AnimatedAgentDisplay(props) {
	let impactAgent = props.impactAgent
	let recommendationAgent = props.recommendationAgent
	const classes = useStyles();

	const getText = (text, type) => {
		let regex = /^\d+\. .+?:\s*/;
		if (regex.test(text)) {
			let title = text.substring(0, text.indexOf(":") + 1).slice(3)
			let details = text.substring(text.indexOf(":") + 1)
			if (type === "impact") {
				return (<Typography key={title} sx={{ marginTop: '15px' }}><span style={{ fontWeight: 'bold', color: 'red' }}>{title}</span>{details}</Typography>)
			} else {
				return (<Typography key={title} sx={{ marginTop: '15px' }}><span style={{ fontWeight: 'bold', color: 'blue' }}>{title}</span>{details}</Typography>)
			}
		} else if (text.includes(":")) {
			if (type === 'impact') {
				return (<Typography key={text} sx={{ marginTop: '15px', fontWeight: 'bold', color: 'red' }}>{text}</Typography>)
			} else {
				return (<Typography key={text} sx={{ fontWeight: 'bold', color: 'blue' }}>{text}</Typography>)
			}
		} else {
			return (<Typography key={text} sx={{ marginTop: '15px' }}>{text}</Typography>)
		}
	}

	return (
		<>
			<Stack direction="row" spacing={2}>
				{/* Impact Agent Display */}
				<Box className={classes.agentContainer}>
					<Stack direction="row" spacing={3} sx={{ marginBottom: "20px" }}>
						<Avatar sx={{ width: "45px", height: "45px" }}><img src={require('../../botIcon1.png')} style={{ width: "35px", height: "35px" }} alt="impact agent bot"/></Avatar>
						<Typography sx={{ fontSize: '20px', paddingTop: "5px", fontWeight: 'bold' }}>Impact Agent</Typography>
					</Stack>
					<Delayed waitBeforeShow={1000}>
						<Typography><span className={classes.boldText}>Trigger: </span>{impactAgent.input}</Typography>
						<Delayed waitBeforeShow={2000}>
							{
								impactAgent.output.split("\n\n").map((impact, index) => {
									return getText(impact, "impact")
								})
							}
							<Delayed waitBeforeShow={3000}>
								<Accordion sx={{ marginTop: '20px' }}>
									<AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontFamily: 'Roboto', fontWeight: 'bold' }}>Expand for More Details</AccordionSummary>
									<AccordionDetails>
										<Typography className={classes.boldText}>SPARQL Query:</Typography>
										<SqlCodeDisplay code={impactAgent.sparql_query} />
										<Typography className={classes.boldText}>SPARQL Result:</Typography>
										<SqlCodeDisplay code={JSON.stringify(impactAgent.sparql_result)} />
									</AccordionDetails>
								</Accordion>
							</Delayed>
						</Delayed>
					</Delayed>
				</Box>
				{/* Recommendation Agent Display */}
				<Box className={classes.agentContainer}>
					<Stack direction="row" spacing={3} sx={{ marginBottom: "20px" }}>
						<Avatar sx={{ width: "45px", height: "45px" }}><img src={require('../../botIcon2.png')} style={{ width: "35px", height: "35px" }} alt="recommendation agent bot"/></Avatar>
						<Typography sx={{ fontSize: '20px', paddingTop: "5px", fontWeight: 'bold' }}>Recommendation Agent</Typography>
					</Stack>
					<Delayed waitBeforeShow={6000}>
						{
							recommendationAgent.split("\n \n").map((recommendation, index) => {
								return getText(recommendation, "recommendation")
							})
						}
					</Delayed>
				</Box>
			</Stack>
		</>
	);
}

export default AnimatedAgentDisplay;