import React, { useState } from 'react'
import {
    Typography,
    Box,
    TextField,
    Stack,
    Button
} from '@mui/material';
import { createUseStyles } from "react-jss";
import axios from 'axios';
import Chatbot from './Chatbot';

const useStyles = createUseStyles({
    container: {
        backgroundColor: "#CAACFF",
        display: 'flex',
        flexDirection: 'row',
        minHeight: "100vh",
        maxHeight: "100vh",
    },
    leftPanel: {
        backgroundColor: "#4F2990",
        color: 'white',
        width: "20%",
        padding: "25px",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    mainContent: {
        padding: '25px',
        width: "83%",
    },
    textField: {
        width: "400px",
        "& .MuiFilledInput-underline:after": {
            borderBottomColor: '#711089'
        },
        backgroundColor: '#f2f2f2'
    },
    logoRow: {
        display: 'flex',
        // justifyContent: 'space-between', // use this when client logo is added
        justifyContent: 'flex-end',
        marginBottom: '40px'
    },
    loginButton: {
        '&.MuiButtonBase-root:hover': {
            backgroundColor: '#4F2990'
        },
        backgroundColor: "#4F2990",
        height: "40px",
        width: "100px"
    },
    forgotPassword: {
        "&.MuiTypography-root:hover": {
            cursor: 'pointer'
        },
        color: "#711089"
    }
})

function Login() {
    const classes = useStyles();
    const [login, setLogin] = useState(false)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    // Temporary store credentials until API is integrated
    const loginCredentials = [
        {
            "username": "user1",
            "password": "password1"
        },
        {
            "username": "user2",
            "password": "password2"
        },
        {
            "username": "user3",
            "password": "password3"
        }
    ]

    const handleLoginButton = () => {
        setError("")
        if (username === "" && password === "") {
            setError('Please enter a username and password')
            return
        }

        if (username === "") {
            setError("Please enter a username")
            return
        }

        if (password === "") {
            setError("Please enter a password")
            return
        }

        let userLogin = {
            "username": username,
            "password": password
        }

        // BEFORE RUNNING: Replace API URL with actual endpoint and comment out placeholder below
        // axios.post(process.env.REACT_APP_API_URL + "API URL", userLogin)
        //     .then((response) => {
        //         console.log("API Response for Login:")
        //         console.log(response)
        //         setLogin(true)
        //         return
        //     })
        //     .catch((e) => {
        //         console.log(e)
        //         setError("Incorrect username or password")
        //         return
        //     })

        // Temporary check credentials until API is integrated
        for (let i = 0; i < loginCredentials.length; i++) {
            let current = loginCredentials[i]
            if (current.username === username && current.password === password) {
                setLogin(true)
                return
            }
        }
        setError("Incorrect username or password")
    }

    return (
        !login ?
            <Box className={classes.container}>
                <Box className={classes.leftPanel}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', marginTop: "150px" }}>Generative AI Q&A Assistant</Typography>
                    <img alt="question and message icons" style={{ height: '200px', width: "200px", marginTop: '50px' }} src="https://s3-alpha-sig.figma.com/img/179e/a434/84f5d87a47a1110eb78800a43b511273?Expires=1722211200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=GFYTseYl5jJbFjq1-FZdpbOALfMJNv9nOzHu6ifnXCxeDznFnrTgkoO-rRM12EegnkyzE5H-B7gJJ7aYKh57PD3Ij3b~uIl0SM3TsiCvxQXo8hpvONE5JIVoMzvot5zL24iqQaJuoQUGyK~HVoSmKg86JqnU-4rOG6MBtSlUW3SROX5l77wGnqDy8g-E3hApRBRlK03CioRf9zlQCNj1ndHWZTGUq8SPyg-sRx1AbA5VhGI8PaXtGciXa7Z6dYX3PEQQvrN4LLD-qjqO-HwrvvKcowiyZZrxKNG0lFWHkYvV3LfINvP9AS-5Y9Ogm8l9h0P6b-X4yo2Qt-HTeRP3Iw__" />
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
                    <Stack direction="column" spacing={5} sx={{ display: 'flex', alignItems: 'center', marginTop: '200px' }}>
                        <Box>
                            <Typography sx={{ color: "#711089" }}>Username</Typography>
                            <TextField variant='filled' className={classes.textField} value={username} onChange={(event) => setUsername(event.target.value)}
                                inputProps={{
                                    style: {
                                        padding: '15px'
                                    }
                                }} />
                        </Box>
                        <Box>
                            <Typography sx={{ color: "#711089" }}>Password</Typography>
                            <TextField variant='filled' className={classes.textField} value={password} onChange={(event) => setPassword(event.target.value)} type='password'
                                inputProps={{
                                    style: {
                                        padding: '15px'
                                    }
                                }} />
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                                <Typography className={classes.forgotPassword} onClick={() => console.log("TO DO: add onclick event")}>Forgot password?</Typography>
                            </Box>
                        </Box>
                        {
                            error !== "" ?
                                <Typography sx={{ color: 'red' }}>{error}</Typography>
                                : <></>
                        }
                        <Button variant='contained' className={classes.loginButton} onClick={handleLoginButton}>Login</Button>
                    </Stack>
                </Box>
            </Box>
            :
            <Chatbot />
    )
}

export default Login