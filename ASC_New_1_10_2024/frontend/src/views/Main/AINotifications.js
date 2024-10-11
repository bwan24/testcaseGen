import React from "react";
import { createUseStyles } from "react-jss";
import {
    Typography,
    Box,
    Stack,
    Avatar,
    List,
    ListItemAvatar,
    ListItemText,
    ListItemButton,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from "@mui/material";
import NotificationsIcon from '@mui/icons-material/Notifications';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import SqlCodeDisplay from "./SqlCodeDisplay";
import "../../prism.css"
import dayjs from "dayjs";
import { RED } from "../../Constants";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AnimatedAgentDisplay from "./AnimatedAgentDisplay";
import RegularAgentDisplay from "./RegularAgentDisplay";

const useStyles = createUseStyles({
    container: {
        padding: "30px",
        height: "60%",
        marginBottom: '100px'
    },
    list: {
        backgroundColor: 'white',
        boxShadow: "2px 4px 12px #00000014",
        width: "25%",
        paddingTop: '0px',
        paddingBottom: '0px',
        height: "fit-content",
        border: "1px solid gray"
    },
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
    title: {
        fontWeight: 'bold'
    },
    alertDetailsBox: {
        backgroundColor: 'white',
        width: "75%",
        padding: "30px",
        overflowY: 'auto',
        maxHeight: "450px",
        minHeight: "450px"
    },
    avatar: {
        width: "45px",
        height: "45px",
    },
    impactText: {
        marginTop: '15px',
        fontWeight: 'bold',
        color: 'red'
    },
    recommendationText: {
        marginTop: '15px',
        fontWeight: 'bold',
        color: 'blue'
    }
})


function AINotifications(props) {
    const classes = useStyles();
    const impactAgent = require("./ImpactFiles/Quantity Produced/Impact.json")
    const recommendationAgent = require("./ImpactFiles/Quantity Produced/Recommendation.json")
    const animationFlag = props.animationFlag

    const handleListItemClick = (event, index) => {
        props.setSelectedIndex(index);
        props.setTabValue(0)
        props.setAnimationFlag(false)
    };

    return (
        <Box className={classes.container}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h4" className={classes.title}>AI Notifications</Typography>
                <Typography variant="h6">{dayjs().format("MMMM D, YYYY")}</Typography>
            </Box>
            <Stack direction="row" spacing={2} sx={{ marginTop: "25px" }}>
                <List className={classes.list}>
                    {
                        props.displayNewAlert ?
                            <ListItemButton className={classes.listItemButton} selected={props.selectedIndex === 1} onClick={(event) => handleListItemClick(event, 1)}>
                                <ListItemAvatar>
                                    <Avatar sx={{ width: "45px", height: "45px", backgroundColor: RED }}><ErrorOutlineIcon /></Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary="Worker Count Below Minimum Requirement"
                                    secondary={props.alertTitle.split("Worker")[0]}
                                    sx={{ color: RED }}
                                />
                            </ListItemButton>
                            : <></>
                    }
                    <ListItemButton className={classes.listItemButton} selected={props.selectedIndex === 0} onClick={(event) => handleListItemClick(event, 0)}>
                        <ListItemAvatar>
                            <Avatar className={classes.avatar}><NotificationsIcon /></Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary="Late Trailer Event Trigger"
                            secondary="7:45 AM"
                        />
                    </ListItemButton>
                    <Divider />
                    <ListItemButton className={classes.listItemButton}>
                        <ListItemAvatar>
                            <Avatar className={classes.avatar}><NotificationsIcon /></Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary="Production Line Down Event Trigger"
                            secondary="6:15 AM"
                        />
                    </ListItemButton>
                    <Divider />
                    <ListItemButton className={classes.listItemButton}>
                        <ListItemAvatar>
                            <Avatar className={classes.avatar}><NotificationsIcon /></Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary="Production Schedule Change Event Trigger"
                            secondary="5:35 AM"
                        />
                    </ListItemButton>
                </List>
                {
                    // Placeholder late trailer notification
                    props.selectedIndex === 0 ?
                        <>
                            <Box className={classes.alertDetailsBox}>
                                <Stack direction="row" spacing={2}>
                                    {/* Impact Agent */}
                                    <Box className={classes.agentContainer}>
                                        <Stack direction="row" spacing={3} sx={{ marginBottom: "20px" }}>
                                            <Avatar sx={{ width: "45px", height: "45px" }}><img src={require('../../botIcon1.png')} style={{ width: "35px", height: "35px" }} alt="impact agent bot"/></Avatar>
                                            <Typography sx={{ fontSize: '20px', paddingTop: "5px", fontWeight: 'bold' }}>Impact Agent</Typography>
                                        </Stack>
                                        <Typography><span className={classes.boldText}>Trigger: </span>Inbound Trailer 32 from FC001 arrived late to Site B at 7:30 am. It was originally scheduled to arrive at 5:45 am.</Typography>
                                        <Typography className={classes.impactText}>Based on the data provided, FC001 will have the following impacts:</Typography>
                                        <Typography sx={{ marginTop: '15px' }}><span className={classes.impactText}>Delay on Production Schedule: </span>A late trailer can delay the production schedule of all upcoming orders dependent on the inbound goods. Order 3001, will not finish at it's scheduled completion time of 2:30 pm.</Typography>
                                        <Typography sx={{ marginTop: '15px' }}><span className={classes.impactText}>Dock Door Availability: </span>The late trailer arrival will impact the availability of dock doors at the site. Since Dock Door 5 will be unavailable at 3:00 pm for outbound Trailer 12, there will be a delay on Order 2001.</Typography>


                                        <Accordion sx={{ marginTop: "20px" }}>
                                            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontFamily: 'Roboto', fontWeight: 'bold' }}>Expand for More Details</AccordionSummary>
                                            <AccordionDetails>
                                                <Typography><span className={classes.boldText}>Prompt: </span>What is the impact on the upcoming orders if 'arrivalTime' for inbound trailer 32 arrived past the 'expectedArrivalTime'?</Typography>
                                                <Typography className={classes.boldText}>SPARQL Query:</Typography>
                                                <SqlCodeDisplay code={'SELECT output\n From upcoming_orders.impact\n WHERE arrivalTime > expectedArrivalTime AND trailerID = 32'} />
                                                <Typography className={classes.boldText}>SPARQL Result:</Typography>
                                                <SqlCodeDisplay code={'[{0: "Delay on Order 3001 due to late inbound products"}]'} />
                                            </AccordionDetails>
                                        </Accordion>
                                    </Box>
                                    {/* Recommendation Agent */}
                                    <Box className={classes.agentContainer}>
                                        <Stack direction="row" spacing={3} sx={{ marginBottom: "20px" }}>
                                            <Avatar sx={{ width: "45px", height: "45px" }}><img src={require('../../botIcon2.png')} style={{ width: "35px", height: "35px" }} alt="recommendation agent bot"/></Avatar>
                                            <Typography sx={{ fontSize: '20px', paddingTop: "5px", fontWeight: 'bold' }}>Recommendation Agent</Typography>
                                        </Stack>
                                        <Typography className={classes.recommendationText}>Here are some recommended actions to mitigate the effect of the late trailer:</Typography>
                                        <Typography sx={{ marginTop: "15px" }}><span className={classes.recommendationText}>Increase Production Quantity: </span>To minimize the impact of Order 3001 being incomplete, it is suggested to increase the production quantity for Product 748584 to 5000 units. This will help mitigate the late inbound products and Order 3001 will meet it's scheduled completion time.</Typography>
                                        <Typography sx={{ marginTop: "15px" }}><span className={classes.recommendationText}>Change Dock Door: </span>To prevent Trailer 12 from departing late, move the trailer to Dock Door 9. This will allow the trailer to depart at it's scheduled time of 4:30 am tomorrow and prevent Order 2001 from arriving late to FC001.</Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </>
                        // Low worker count notification
                        : props.selectedIndex === 1 ?
                            <Box className={classes.alertDetailsBox}>
                                {
                                    animationFlag ?
                                        <AnimatedAgentDisplay impactAgent={impactAgent} recommendationAgent={recommendationAgent.output} />
                                        : <RegularAgentDisplay impactAgent={impactAgent} recommendationAgent={recommendationAgent.output} />
                                }
                            </Box>
                            : <></>
                }
            </Stack>
        </Box>
    );
}

export default AINotifications;