import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Typography,
    Box,
    Alert,
    Drawer,
    IconButton
} from "@mui/material";
import dayjs from "dayjs";
import Chatbot from "./Chatbot";
import OverviewKPI from "./KPISection/OverviewKPI";
import AINotifications from "./AINotifications";
import ChatBotFooter from "./ChatBotFooter";
import { CORE_PURPLE, RED } from "../../Constants";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const useStyles = createUseStyles({
    alert: {
        position: 'sticky',
        top: '25px',
        zIndex: "2",
        fontSize: "20px",
        fontWeight: 'bold',
        "& .MuiAlert-icon": {
            fontSize: 30
        },
        marginLeft: "10px",
        marginRight: "10px",
        backgroundColor: RED,
        "&:hover": {
            backgroundColor: '#ff0000',
            cursor: 'pointer',
        },
    },
    container: {
        background: "linear-gradient(-176deg, #e3e5e8, #e3e5e8 58%, #7500c0 50%, #7500c0)"
    },
})

function Overview() {
    const classes = useStyles();
    const [impactAgent, setImpactAgent] = useState()
    const [recommendationAgent, setRecommendationAgent] = useState()
    const [alert, setAlert] = useState(false)
    const [displayNewAlert, setDisplayNewAlert] = useState(false)
    const [alertTitle, setAlertTitle] = useState()
    const [openChat, setOpenChat] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [tabValue, setTabValue] = useState(0)
    const [animationFlag, setAnimationFlag] = useState(false)

    // Calls to backend API to get agent information
    useEffect(() => {

        let impacts = ["Quantity Produced", "Work Order Routing", "Equipment Capacity", "Lead Time"]

        axios.post(process.env.REACT_APP_API_URL + "/api/impactAgent", impacts)
            .then(response => {
                console.log("Impact Agent API Response:")
                console.log(response)
                setImpactAgent(response.data)

                // Send alert notification when API returns a response
                setAlertTitle(dayjs().format('h:mm A') + " Worker Count Below Minimum Requirement.")
                setAlert(true)
            })
            .catch((e) => [
                console.log(e)
            ])

        axios.post(process.env.REACT_APP_API_URL + "/api/recommendationAgent", impacts)
            .then(response => {
                console.log("Recommendation Agent Response:")
                console.log(response)
                setRecommendationAgent(response.data)
            })
            .catch((e) => [
                console.log(e)
            ])

        // Manual time delay and output for demo
        // setTimeout(() => {
        //     setImpactAgent("")
        //     setRecommendationAgent("")

        //     setAlertTitle(dayjs().format('h:mm A') + " Worker Count Below Minimum Requirement")
        //     setAlert(true)
        // }, 20000)

    }, [])

    const toggleChatDrawer = (newOpen) => () => {
        setOpenChat(newOpen)
    }

    const handleAlertClicked = () => {
        window.scrollTo(0, 0)
        setDisplayNewAlert(true)
        setAlert(false)
        setSelectedIndex(1)
        setTabValue(0)
        setAnimationFlag(true)
    }

    return (
        <>
            <Box className={classes.container}>
                {
                    alert ?
                        <Alert variant="filled" severity="error" className={classes.alert} onClick={() => handleAlertClicked()}>
                            <Typography variant="h7">{alertTitle} <span style={{ fontStyle: 'italic' }}> (Click for more details)</span></Typography>
                        </Alert>
                        : <></>
                }
                <AINotifications impactAgent={impactAgent} recommendationAgent={recommendationAgent} displayNewAlert={displayNewAlert} alertTitle={alertTitle} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} tabValue={tabValue} setTabValue={setTabValue} animationFlag={animationFlag} setAnimationFlag={setAnimationFlag} />
                <OverviewKPI />
            </Box>
            <Drawer open={openChat} onClose={toggleChatDrawer(false)} anchor="bottom" PaperProps={{ sx: { width: "55%", height: "80%", borderTopLeftRadius: "15px", marginLeft: 'auto' } }}>
                <Box sx={{ padding: "5px", borderBottom: 1, borderColor: 'divider' }}>
                    <IconButton onClick={toggleChatDrawer(false)}><ExpandMoreIcon sx={{ width: "30px", height: "30px", color: CORE_PURPLE }} /></IconButton>
                </Box>
                <Chatbot />
            </Drawer>
            {
                !openChat ?
                    <ChatBotFooter setOpenChat={setOpenChat} />
                    : <></>
            }
        </>
    );
}

export default Overview;