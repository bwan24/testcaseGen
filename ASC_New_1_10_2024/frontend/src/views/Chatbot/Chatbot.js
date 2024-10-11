import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import {
    Typography,
    Box,
    Divider,
    FormControl,
    Select,
    MenuItem,
    Button,
    Grid,
    TextField,
} from "@mui/material";
import '../../App.css'
import axios from "axios";

const useStyles = createUseStyles({
    container: {
        backgroundColor: "#CAACFF",
        display: 'flex',
        flexDirection: 'row',
        minHeight: "100vh",
        maxHeight: "100vh",
        overflowY: 'auto'
    },
    leftPanel: {
        backgroundColor: "#4F2990",
        color: 'white',
        width: "20%",
        padding: "25px"
    },
    mainContent: {
        padding: '25px',
        width: "83%",
    },
    logoRow: {
        display: 'flex',
        // justifyContent: 'space-between', // use this when client logo is added
        justifyContent: 'flex-end',
        marginBottom: '40px'
    },
    chatHeader: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    button: {
        '&.MuiButtonBase-root': {
            border: '1px solid #d9d9d9',
        },
        '&.MuiButtonBase-root:hover': {
            backgroundColor: 'transparent'
        },
        textTransform: 'none',
        width: '100%',
        padding: '10px',
        color: 'black',
        fontSize: "16px",
        height: '100%'
    },
    submitButton: {
        '&.MuiButtonBase-root:hover': {
            backgroundColor: '#4F2990'
        },
        backgroundColor: "#4F2990",
        margin: "5px 0px 0px 10px",
        height: "45px"
    },
    inputContainer: {
        position: "absolute",
        bottom: 40,
        width: "70%",
        display: 'flex',
        paddingLeft: '60px',
        flexDirection: 'column',  // Arrange items vertically
    },
})


function Detailed() {
    const classes = useStyles();
    const [category, setCategory] = useState("All") // selected category from left side panel
    const [message, setMessage] = useState("") // question input from user
    const [questionAsked, setQuestionAsked] = useState(false) // flag for when user sends initial question
    const [loading, setLoading] = useState(false)

    const handleCategoryChange = (event) => {
        setCategory(event.target.value)
    }

    const handleUserQuestion = (event) => {
        setMessage(event.target.value)
    }

    // Sends user message to backend and receives a response back
    const handleSubmitButton = (message) => {
        setLoading(true)
        setQuestionAsked(true)
        setMessage("")
        addUserMessage(message)

        let userInput = {
            "category": category,
            "message": message
        }

        // BEFORE RUNNING: Replace API URL with actual endpoint and comment out placehold below
        // axios.post(process.env.REACT_APP_API_URL + "API URL", userInput)
        //     .then((response) => {
        //         console.log("API Response for Chatbot:")
        //         console.log(response)
        //         setLoading(false)
        //         addBotMessage(response.data)
        //     })
        //     .catch((e) => {
        //         console.log(e)
        //         setLoading(false)
        //         addBotMessage('Sorry, I cannot help with that. Please ask another question')
        //     })

        // Placeholder to test response display
        setTimeout(() => {
            setLoading(false)
            addBotMessage("hello!")
        }, 1000)
    }

    const addUserMessage = (message) => {
        // Display user message chat bubble
        const messageContainer = document.createElement('div')
        messageContainer.className = 'message-container'
        const userMessage = document.createElement('div')
        userMessage.className = "user-message"
        userMessage.textContent = message
        messageContainer.appendChild(userMessage)
        document.getElementById('chat-window').appendChild(messageContainer)

        // Display typing bubble as loading for API response
        const div = document.createElement("div")
        div.className = 'bot-div'
        div.id = "typingBubble"
        const loadingMessage = document.createElement('div')
        loadingMessage.className = "bot-response";
        const loadingDot1 = document.createElement('div')
        const loadingDot2 = document.createElement('div')
        const loadingDot3 = document.createElement('div')
        loadingDot1.className = "typing__dot"
        loadingDot2.className = "typing__dot"
        loadingDot3.className = "typing__dot"
        loadingMessage.append(loadingDot1)
        loadingMessage.append(loadingDot2)
        loadingMessage.append(loadingDot3)
        div.append(loadingMessage)
        document.getElementById('chat-window').append(div)

        scrollChatToBottom()
    }

    const addBotMessage = (message) => {
        // Remove typing bubble
        if (!loading) {
            document.getElementById('typingBubble').remove()
        }

        // Display bot response bubble
        const div = document.createElement("div")
        div.className = 'bot-div'
        const botMessage = document.createElement("div");
        botMessage.className = "bot-response";
        botMessage.textContent = message;
        div.append(botMessage)
        document.getElementById("chat-window").appendChild(div);

        scrollChatToBottom()
    }

    const scrollChatToBottom = () => {
        var chatWindow = document.getElementById("chat-window")
        chatWindow.scrollTop = chatWindow.scrollHeight
    }

    return (
        <Box className={classes.container}>
            <Box className={classes.leftPanel}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: "50px" }}>Autonomous Supply Chain</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Features</Typography>
                <Typography>This powerful Q&A assistant leverages the knowledge base containing various categories of data such as database discovery outputs, IDM redbooks related to IBM z, Service Now ticket history, providing access to relevant information across the categories.</Typography>
                <Divider sx={{ backgroundColor: 'white', margin: "50px 0px 50px 0px" }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Select Category</Typography>
                <Typography>Choose a category to refine your search:</Typography>
                <FormControl fullWidth sx={{ marginTop: '10px' }}>
                    <Select
                        id="category-select"
                        value={category}
                        onChange={handleCategoryChange}
                        inputProps={{
                            MenuProps: {
                                MenuListProps: {
                                    sx: {
                                        backgroundColor: 'white',
                                    }
                                }
                            }
                        }}
                        sx={{ backgroundColor: 'white' }}
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="DatabaseDiscovery">DatabaseDiscovery</MenuItem>"
                        <MenuItem value="Redbooks">Redbooks</MenuItem>
                        <MenuItem value="ServiceNow">ServiceNow</MenuItem>
                    </Select>
                </FormControl>
            </Box>
            <Box className={classes.mainContent}>
                <Box className={classes.logoRow}>
                    {/* Add client logo here
                    <img
                        src=""
                        alt="Client Logo"
                        style={{ width: "100px" }}
                    /> */}
                    <img
                        src="https://www.accenture.com/content/dam/accenture/final/images/icons/symbol/Acc_Logo_Black_Purple_RGB.png"
                        alt="Accenture logo with greater than sign"
                        style={{ width: "100px" }}
                    />
                </Box>
                <Box className={classes.chatHeader}>
                    {
                        !questionAsked ?
                            <>
                                <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '15px' }}>Welcome to Generative AI Q&A Assistant</Typography>
                                <Typography sx={{ marginBottom: '5px' }}>Get quick answers to your questions. Select a category on the left and type your question below.</Typography>
                                <Typography>Below are a few sample questions to get you started:</Typography>
                                <Grid container spacing={2} sx={{ margin: "10px 0px 40px 0px", width: "90%" }}>
                                    <Grid item xs={6}>
                                        <Button variant="outlined" className={classes.button} onClick={(event) => handleSubmitButton(event.target.textContent)}>
                                            What are the considerations while upgrading to IBM z16?
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Button variant="outlined" className={classes.button} onClick={(event) => handleSubmitButton(event.target.textContent)}>
                                            List the programs that are not complex but difficult to maintain
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Button variant="outlined" className={classes.button} onClick={(event) => handleSubmitButton(event.target.textContent)}>
                                            List the cryptographic features of IBM z16
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Button variant="outlined" className={classes.button} onClick={(event) => handleSubmitButton(event.target.textContent)}>
                                            List down the tables which are being used only for select operation
                                        </Button>
                                    </Grid>
                                </Grid>
                            </>
                            : <></>
                    }
                </Box>
                <div id="chat-window" style={{ overflowY: 'auto', maxHeight: "75vh" }}></div>
                <Box>
                    {/* <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>Ask Your Question</Typography> */}
                    <Box className={classes.inputContainer}>
                        <Typography>You can ask a question from the category: {category}</Typography>
                        <Box>
                            <TextField id="question-textfield" variant="outlined" sx={{ minWidth: "90%", backgroundColor: 'white' }} value={message} onChange={handleUserQuestion}
                                InputProps={{
                                    onKeyUp: (event) => {
                                        event.preventDefault()
                                        if (event.key === 'Enter' && message !== "") {
                                            handleSubmitButton(message)
                                        }
                                    },
                                }}
                            />
                            <Button variant="contained" className={classes.submitButton} onClick={() => handleSubmitButton(message)}>Submit</Button>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default Detailed;