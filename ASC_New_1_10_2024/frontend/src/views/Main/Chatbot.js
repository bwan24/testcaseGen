import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Box,
    TextField,
    Chip,
    Typography,
    Avatar,
    Stack,
    IconButton
} from "@mui/material";
import { CORE_PURPLE, DARK_GRAY } from "../../Constants";
import '../../App.css'
import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';

const useStyles = createUseStyles({
    chatContainer: {
        backgroundColor: 'white',
        padding: "20px",
        borderRadius: "15px",
        minHeight: "85%",
        maxHeight: "85%",
        position: "relative",
    },
    inputContainer: {
        position: "absolute",
        bottom: 0,
        width: "95%",
        marginBottom: "15px",
        display: 'flex',
        justifyContent: 'center',
    },
    inputField: {
        marginRight: '25px',
        width: "100%",
        "& .MuiOutlinedInput-root": {
            "&.Mui-focused fieldset": {
                borderColor: "#bfbfbf",
                boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;",
            }
        },
    },
    chip: {
        '&:hover': {
            backgroundColor: '#d1e6fa',
            cursor: 'pointer'
        },
        '&.MuiChip-root': {
            '&:hover': {
                backgroundColor: '#d1e6fa',
            }
        }
    }
})

function Chatbot() {
    const classes = useStyles();
    const [userInput, setUserInput] = useState("")
    const [loading, setLoading] = useState(false)
    const [buttonColor, setButtonColor] = useState(DARK_GRAY)
    const [disableSend, setDisableSend] = useState(true)

    // Temp variables for demo
    const [chipClicked, setChipClicked] = useState(false)

    const [count, setCount] = useState(0)

    useEffect(() => {
        if (userInput === "") {
            setButtonColor(DARK_GRAY)
            setDisableSend(true)
        } else {
            setButtonColor(CORE_PURPLE)
            setDisableSend(false)
        }
    })

    const handleMessageSend = (message) => {

        setLoading(true)
        addUserMessage(message)

        setUserInput("")

        axios.post(process.env.REACT_APP_API_URL + "/chatbot", "searchtext=" + message, { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
            .then(response => {
                console.log("API Response for Chatbot:")
                console.log(response)
                setLoading(false)
                addBotMessage(response.data.bot_response)
            })
            .catch((e) => {
                console.log(e)
                setLoading(false)
                addBotMessage("Sorry, I cannot help with that. Please ask another question")
            })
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

        const botIcon = document.createElement('div')
        botIcon.className = "bot-icon"
        botIcon.innerHTML = '<div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-mkijz0-MuiAvatar-root"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAD60lEQVR4nO2YXW/bVBjHfQN8CL4B4qX2cdIEQXtDsrWxk2ZxznHi1ElsJ1oliuCK1Zk2CS62qbY24AuA4DPwIu7KBXA1pCK6a7ohbjag7c26dg86bus6tmM12G2wlEf6SdHJo3P+/+exk3MOw0xjGtOYRligcruEKp2HqNze5pfUBSZtwWGyzREZKCyWf2fSFqxa3mbVClBmlsvpMzDTKyyw+iI49IuXmTQGqqpAYdIaSFKAwqQ1OEKAwqQ1uKYEFOb/EJdXP3lJNu33sGn/hAf2HhnYkCR4YO8dzW2t0rUSFV837ZeJaf2StGgyEus+XTMR8bQaFyvedk0k0gn62Fy8ePsI0343tgEysH6emIGB9WN8A6a1O7kOWLsJdCBQFSgaJuSqK8ALRiLkqitwqbfmzO1fL3EDxd4a8KJ+Llzqr8UzkC1130CC/hVfMh7xJf2QVsc/YV7qA1/uumSqBsxKPQf62ftdGFH5OakfWM/pEtVSMh4hwfiSFfXXQ8XzotFHovbMXxX/hGip48LXdJj/+DMob/0F4tYTmPvoU2fMmzNuPvEb8HdK0PYzJa03JD5T1uZ4sXMYVrGAgeMdJiUra46QpT/AQfztCWSJNpQzbj7xGwjrpNg5REL3LdcAqnS+G1W1gIHasku2qbtiTqBj3pxx80lEx4eodL5xDXDV5Z1RVQtMeLxFpmSVblCQ0h3KGTefRHTcC9V8aqCm7KBaC8IITFhvuGRb7aCgVnsoZ9x8Euh4uC50pfX36SMkKd+Oqpp/wpODOiWjqgFBdMybM24+iei4F05SvvZ0gLyNJPkwrGoBAzJ2ySwrID54fPpSbj12xrw54+aTiI6fwNUbB3yNvDn0S4Rww2Ax2fdXLWCgUXdBLRnmbq87oqiYuVvrzpg3Z9x8EtHxoysasj9DiB76X4Ca9dc4uf4FJ+OHrIwPwioy21aAU2ouSMWQacsO9LP3uzCi8mfbIY+sjIGV8XOO4G2W4M95jF+Nt5VYfR+4VvVcKKx+EDAwc/Udh7FERxmgGy66UFaTgVWXEiGryVB0xAc3c6yx4JDK7TQ2rR3nZk+t/JPKA4107c6v9MVmG9LmfzZAbwkmZaC48uEGqinA1Zp2vEP9wLp/4Y/P2vqDTFl/ikTtIFvuvsLEvlY5q4nrNpAbd8O5fnbxuerVP+lZAAn6vVjiXRM3b75IbwnoQTvyxb5xF0TchMXFxSFEohyZGP3C7tWv3dks9syNjNB7eiz+e4T6LzAXHYVCAcI46xkZCfozWvmJiKcxPz8PYUQKL+m7SDA2+ZJux37m40Y+n/8hn8+Dl1wutzFRUdOYxjSmwZxH/AsQqKEpcBUiXQAAAABJRU5ErkJggg==" style="width: 30px; height: 30px;"></div>'

        const loadingMessage = document.createElement('div')
        loadingMessage.className = "bot-message";
        const loadingDot1 = document.createElement('div')
        const loadingDot2 = document.createElement('div')
        const loadingDot3 = document.createElement('div')
        loadingDot1.className = "typing__dot"
        loadingDot2.className = "typing__dot"
        loadingDot3.className = "typing__dot"
        loadingMessage.append(loadingDot1)
        loadingMessage.append(loadingDot2)
        loadingMessage.append(loadingDot3)

        div.append(botIcon)
        div.append(loadingMessage)

        document.getElementById('chat-window').append(div)

        scrollChatToBottom()
    }

    const addBotMessage = (botResponse) => {
        // Remove typing bubble
        if (!loading) {
            document.getElementById('typingBubble').remove()
        }

        // Display bot response bubble
        const div = document.createElement("div")
        div.className = 'bot-div'

        // const messageContainer = document.createElement("div");
        // messageContainer.className = "message-container";
        const botMessage = document.createElement("div");
        botMessage.className = "bot-message";
        botMessage.textContent = botResponse;

        const botIcon = document.createElement('div')
        botIcon.className = "bot-icon"
        botIcon.innerHTML = '<div class="MuiAvatar-root MuiAvatar-circular MuiAvatar-colorDefault css-mkijz0-MuiAvatar-root"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAD60lEQVR4nO2YXW/bVBjHfQN8CL4B4qX2cdIEQXtDsrWxk2ZxznHi1ElsJ1oliuCK1Zk2CS62qbY24AuA4DPwIu7KBXA1pCK6a7ohbjag7c26dg86bus6tmM12G2wlEf6SdHJo3P+/+exk3MOw0xjGtOYRligcruEKp2HqNze5pfUBSZtwWGyzREZKCyWf2fSFqxa3mbVClBmlsvpMzDTKyyw+iI49IuXmTQGqqpAYdIaSFKAwqQ1OEKAwqQ1uKYEFOb/EJdXP3lJNu33sGn/hAf2HhnYkCR4YO8dzW2t0rUSFV837ZeJaf2StGgyEus+XTMR8bQaFyvedk0k0gn62Fy8ePsI0343tgEysH6emIGB9WN8A6a1O7kOWLsJdCBQFSgaJuSqK8ALRiLkqitwqbfmzO1fL3EDxd4a8KJ+Llzqr8UzkC1130CC/hVfMh7xJf2QVsc/YV7qA1/uumSqBsxKPQf62ftdGFH5OakfWM/pEtVSMh4hwfiSFfXXQ8XzotFHovbMXxX/hGip48LXdJj/+DMob/0F4tYTmPvoU2fMmzNuPvEb8HdK0PYzJa03JD5T1uZ4sXMYVrGAgeMdJiUra46QpT/AQfztCWSJNpQzbj7xGwjrpNg5REL3LdcAqnS+G1W1gIHasku2qbtiTqBj3pxx80lEx4eodL5xDXDV5Z1RVQtMeLxFpmSVblCQ0h3KGTefRHTcC9V8aqCm7KBaC8IITFhvuGRb7aCgVnsoZ9x8Euh4uC50pfX36SMkKd+Oqpp/wpODOiWjqgFBdMybM24+iei4F05SvvZ0gLyNJPkwrGoBAzJ2ySwrID54fPpSbj12xrw54+aTiI6fwNUbB3yNvDn0S4Rww2Ax2fdXLWCgUXdBLRnmbq87oqiYuVvrzpg3Z9x8EtHxoysasj9DiB76X4Ca9dc4uf4FJ+OHrIwPwioy21aAU2ouSMWQacsO9LP3uzCi8mfbIY+sjIGV8XOO4G2W4M95jF+Nt5VYfR+4VvVcKKx+EDAwc/Udh7FERxmgGy66UFaTgVWXEiGryVB0xAc3c6yx4JDK7TQ2rR3nZk+t/JPKA4107c6v9MVmG9LmfzZAbwkmZaC48uEGqinA1Zp2vEP9wLp/4Y/P2vqDTFl/ikTtIFvuvsLEvlY5q4nrNpAbd8O5fnbxuerVP+lZAAn6vVjiXRM3b75IbwnoQTvyxb5xF0TchMXFxSFEohyZGP3C7tWv3dks9syNjNB7eiz+e4T6LzAXHYVCAcI46xkZCfozWvmJiKcxPz8PYUQKL+m7SDA2+ZJux37m40Y+n/8hn8+Dl1wutzFRUdOYxjSmwZxH/AsQqKEpcBUiXQAAAABJRU5ErkJggg==" style="width: 30px; height: 30px;"></div>'

        const reactionContainer = document.createElement("div");
        reactionContainer.className = "reaction-container";

        const copyIcon = document.createElement("div")
        copyIcon.className = "reaction-icon"
        copyIcon.innerHTML = '<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1vw5vym-MuiSvgIcon-root" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="ContentCopyIcon"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"></path></svg>'

        const regenerate = document.createElement("div")
        regenerate.className = "reaction-icon"
        regenerate.innerHTML = '<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1vw5vym-MuiSvgIcon-root" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="RestartAltIcon"><path d="M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6 0 2.97-2.17 5.43-5 5.91v2.02c3.95-.49 7-3.85 7-7.93 0-4.42-3.58-8-8-8m-6 8c0-1.65.67-3.15 1.76-4.24L6.34 7.34C4.9 8.79 4 10.79 4 13c0 4.08 3.05 7.44 7 7.93v-2.02c-2.83-.48-5-2.94-5-5.91"></path></svg>'

        const thumbsUp = document.createElement("div")
        thumbsUp.className = "reaction-icon"
        thumbsUp.innerHTML = '<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1vw5vym-MuiSvgIcon-root" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="ThumbUpOffAltIcon"><path d="m13.11 5.72-.57 2.89c-.12.59.04 1.2.42 1.66.38.46.94.73 1.54.73H20v1.08L17.43 18H9.34c-.18 0-.34-.16-.34-.34V9.82zM14 2 7.59 8.41C7.21 8.79 7 9.3 7 9.83v7.83C7 18.95 8.05 20 9.34 20h8.1c.71 0 1.36-.37 1.72-.97l2.67-6.15c.11-.25.17-.52.17-.8V11c0-1.1-.9-2-2-2h-5.5l.92-4.65c.05-.22.02-.46-.08-.66-.23-.45-.52-.86-.88-1.22zM4 9H2v11h2c.55 0 1-.45 1-1v-9c0-.55-.45-1-1-1"></path></svg>'

        const thumbsDown = document.createElement("div")
        thumbsDown.className = "reaction-icon"
        thumbsDown.innerHTML = '<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-1pbxl32-MuiSvgIcon-root" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="ThumbDownOffAltIcon"><path d="m10.89 18.28.57-2.89c.12-.59-.04-1.2-.42-1.66-.38-.46-.94-.73-1.54-.73H4v-1.08L6.57 6h8.09c.18 0 .34.16.34.34v7.84zM10 22l6.41-6.41c.38-.38.59-.89.59-1.42V6.34C17 5.05 15.95 4 14.66 4h-8.1c-.71 0-1.36.37-1.72.97l-2.67 6.15c-.11.25-.17.52-.17.8V13c0 1.1.9 2 2 2h5.5l-.92 4.65c-.05.22-.02.46.08.66.23.45.52.86.88 1.22zm10-7h2V4h-2c-.55 0-1 .45-1 1v9c0 .55.45 1 1 1"></path></svg>'

        reactionContainer.append(copyIcon)
        reactionContainer.append(regenerate)
        reactionContainer.append(thumbsUp)
        reactionContainer.append(thumbsDown)

        div.append(botIcon)
        div.append(botMessage)
        div.append(reactionContainer)

        console.log(div)

        document.getElementById("chat-window").appendChild(div);
        scrollChatToBottom();
    }

    const scrollChatToBottom = () => {
        var chatWindow = document.getElementById("chat-window")
        chatWindow.scrollTop = chatWindow.scrollHeight
    }

    const handleChipClicked = (text) => {
        setChipClicked(true)
        handleMessageSend(text)
    }

    return (
        <Box className={classes.chatContainer}>
            <div id="chat-window" style={{ overflowY: 'auto', maxHeight: "80%", }}>
                <div style={{ float: 'left' }}>
                    <div style={{ display: 'inline-block' }}>
                        <Avatar sx={{ width: "40px", height: "40px" }}><img src={require('../../botIcon3.png')} style={{ width: "30px", height: "30px" }}></img></Avatar>
                    </div>
                    <div className="bot-message">Hello! I'm your Autonomous Supply Chain assistant. How can I help you?</div>
                </div>
            </div>
            <Box className={classes.inputContainer}>
                <Stack direction="column" spacing={1} sx={{ minWidth: "90%" }}>
                    {/* Topic/question suggestions for the user */}
                    {/* {
                        count === 0 ?
                            <Stack direction="row" spacing={1} sx={{ marginBottom: "10px" }}>
                                <Chip color="primary" variant="outlined" label="Distribution center schedule" className={classes.chip} />
                                <Chip color="primary" variant="outlined" label="Work schedule for Plant 1" className={classes.chip}  onClick={() => handleChipClicked("Work schedule for Plant 1")} />
                                <Chip color="primary" variant="outlined" label="Inbound and outbound trailers" className={classes.chip} />
                            </Stack>
                            : count === 1 ?
                                <Stack direction="row" spacing={1} sx={{ marginBottom: "10px" }}>
                                    <Chip color="primary" variant="outlined" label="Total Worker" className={classes.chip} />
                                    <Chip color="primary" variant="outlined" label="P2" className={classes.chip} />
                                    <Chip color="primary" variant="outlined" label="P3" className={classes.chip} onClick={() => handleChipClicked("P3")} />
                                </Stack>
                                : count === 3 ?
                                    <Stack direction="row" spacing={1} sx={{ marginBottom: "10px" }}>
                                        <Chip color="primary" variant="outlined" label="Yes" className={classes.chip} onClick={() => handleChipClicked("Yes")} />
                                        <Chip color="primary" variant="outlined" label="No" className={classes.chip} />
                                    </Stack>
                                    : <></>
                    } */}
                    <Box>
                        <TextField variant="outlined" className={classes.inputField} value={userInput} onChange={(event) => setUserInput(event.target.value)} autoComplete="off"
                            InputProps={{
                                onKeyUp: (event) => {
                                    event.preventDefault()
                                    if (event.key === 'Enter' && userInput !== "") {
                                        handleMessageSend(userInput)
                                    }
                                },
                                endAdornment: (
                                    <IconButton onClick={() => handleMessageSend(userInput)} disabled={disableSend}><ArrowCircleUpIcon sx={{ color: buttonColor, width: "30px", height: "30px" }} /></IconButton>
                                ),
                                sx: { borderRadius: 3 }
                            }}
                            placeholder="Type a message here"
                        />
                    </Box>
                </Stack>
            </Box>
        </Box>
    );
}

export default Chatbot;