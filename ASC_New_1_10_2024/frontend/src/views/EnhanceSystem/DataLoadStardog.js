import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Box,
    Typography,
    CircularProgress,
    Grid,
    Button,
    Backdrop,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Divider,
    Stack
} from "@mui/material";
import { CORE_PURPLE, CORE_PURPLE_2, LIGHT_GRAY, HOVER_COLOR} from "../../Constants";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ClearIcon from '@mui/icons-material/Clear';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RestartAltIcon from '@mui/icons-material/RestartAlt';


const useStyles = createUseStyles({
    container: {
        backgroundColor: LIGHT_GRAY,
        padding: "25px",
        marginTop: "20px",
        boxShadow: "0px 2px 2px rgba(0, 0, 0, 0.25)",
        borderRadius: "15px",
        marginLeft: "25px",
        marginRight: "25px"
    },
    uploadButton: {
        '&.MuiButtonBase-root': {
            border: '1px solid #a100ff',
            '&:hover': {
                backgroundColor: HOVER_COLOR
            }
        },
        color: 'black',
        '&.MuiButton-root.Mui-disabled': {
            border: '1px solid rgba(0, 0, 0, 0.12)'
        }
    },
    button: {
        backgroundColor: CORE_PURPLE,
        '&.MuiButtonBase-root:hover': {
            backgroundColor: CORE_PURPLE
        }
    },
    table: {
        marginTop: "20px",
        maxWidth: "90%",
        "& .MuiTableCell-head": {
            fontWeight: 'bold',
            color: 'white',
            backgroundColor: CORE_PURPLE_2,
            padding: "12px",
            fontSize: "15px"
        },
        "& .MuiTableRow-root": {
            borderBottom: "2px solid"
        },
    }
})

function DataLoadStardog() {
    const classes = useStyles();
    const [loading, setLoading] = useState(false)
    const [csvFiles, setCsvFiles] = useState({})
    const [ttlFile, setTtlFile] = useState()
    const [smsFile, setSmsFile] = useState()
    const [disableButtons, setDisabledButtons] = useState(false)
    const [error, setError] = useState(false)
    const [outputFile, setOutputFile] = useState()

    const handleSubmitButton = (event) => {
        event.preventDefault()

        // catches error for when submit is clicked without the required files uploaded
        if (Object.keys(csvFiles).length < 0 || !smsFile) {
            setError(true)
        } else {
            setLoading(true)
            setDisabledButtons(true)
            setError(false)

            const formData = new FormData();
            formData.append("sms", smsFile)
            if (Object.keys(csvFiles).length === 1) {
                formData.append("csvFile0", csvFiles[0])
            } else { // Handles multiple csv file uploads
                for (var key in csvFiles) {
                    formData.append("csvFile" + key, csvFiles[key])
                }
            }
            if (ttlFile) {
                formData.append("ttl", ttlFile)
            }
            console.log("SUBMIT BODY:")
            console.log([...formData.entries()])

            // Request made to the backend api
            axios.post(process.env.REACT_APP_API_URL + "/api/UploadFilesToStardog", formData)
                .then(response => {
                    console.log("API RESPONSE (upload to Stardog):")
                    console.log(response)
                    setLoading(false)
                    setOutputFile(response.data)
                })
                .catch((e) => {
                    console.log(e)
                })
        }
    }

    const onCsvFileChange = (event) => {
        let newFiles = event.target.files
        if (newFiles !== 0) {
            if (Object.keys(csvFiles).length > 0) { // append new files if there are files already uploaded
                let temp = csvFiles
                let count = Object.keys(csvFiles).length - 1
                console.log(count)
                Object.keys(newFiles).map((key) => {
                    count = count + 1
                    temp = { ...temp, [count]: newFiles[key] }
                })
                console.log(temp)
                setCsvFiles(temp)
            } else {
                setCsvFiles(event.target.files)
            }
        }
    }

    const onTtlFileChange = (event) => {
        if (event.target.files.length !== 0) {
            setTtlFile(event.target.files[0])
        }
    }

    const onSmsFileChange = (event) => {
        if (event.target.files.length !== 0) {
            setSmsFile(event.target.files[0])
        }
    }

    const handleRemoveCsv = (key) => {
        const filterCSV = Object.keys(csvFiles).filter((data) => {
            return data !== key;
        })
        const newCSV = filterCSV.map((key) => {
            return (csvFiles[key])
        })
        setCsvFiles(newCSV)
    }

    let displayCsvFiles = Object.keys(csvFiles).map(key => {
        return (
            <ListItem key={key} sx={{ paddingLeft: "0px" }}>
                <ListItemIcon><AttachFileIcon /></ListItemIcon>
                <ListItemText sx={{ maxWidth: "100%" }}>{csvFiles[key].name}</ListItemText>
                <IconButton onClick={() => handleRemoveCsv(key)}><ClearIcon /></IconButton>
            </ListItem>
        )
    })

    const resetState = () => {
        setCsvFiles({})
        setTtlFile()
        setSmsFile()
        setDisabledButtons(false)
        setOutputFile()
    }

    return (
        <>
            <Grid container space={2}>
                {
                    !outputFile ?
                        <Grid item xs={8}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>Data Load to Stardog</Typography>
                            <Typography>Upload a data model, mapping, and ontology to update the knowledge graph in Stardog</Typography>
                        </Grid>
                        :
                        <>
                            <Grid item xs={8}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>New Stardog Data Load</Typography>
                                <Stack direction="row" spacing={1}>
                                    <CheckCircleOutlineIcon sx={{ marginRight: "10px", color: 'green', width: "50px", height: "50px" }} />
                                    <Box>
                                        <Typography>The knowledge graph in Stardog has been successfully extended with the given Turtle, Mapping Syntax, and CSV files.</Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                            <Grid item xs={4}>
                                <Box sx={{ display: "flex", alignItems: "right", justifyContent: "right", marginBottom: "10px" }}>
                                    <Button variant="contained" className={classes.button} onClick={() => resetState()} startIcon={<RestartAltIcon />}>Restart</Button>
                                </Box>
                            </Grid>
                        </>
                }
            </Grid>
            <Backdrop open={loading}>
                <CircularProgress color="secondary"></CircularProgress>
            </Backdrop>
            {
                !outputFile ?
                    <Grid container spacing={2} sx={{ marginTop: '20px', marginBottom: '20px' }}>
                        <Grid item xs={4}>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Data File</Typography>
                            </Grid>
                            {
                                csvFiles ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                        <List>
                                            {displayCsvFiles}
                                        </List>
                                    </Grid>
                                    : <></>
                            }
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "40px" }}>
                                <Button variant="outlined" component="label" startIcon={<FileUploadIcon />} className={classes.uploadButton} disabled={disableButtons}>Upload File(s)
                                    <input
                                        type="file"
                                        hidden
                                        multiple
                                        accept=".csv"
                                        onChange={onCsvFileChange}
                                    />
                                </Button>
                            </Grid>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Data Mapping</Typography>
                            </Grid>
                            {
                                smsFile ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginTop: "10px" }}>
                                        <List>
                                            <ListItem sx={{ paddingLeft: "0px" }}>
                                                <ListItemIcon><AttachFileIcon /></ListItemIcon>
                                                <ListItemText>{smsFile.name}</ListItemText>
                                                <IconButton onClick={() => setSmsFile()}><ClearIcon /></IconButton>
                                            </ListItem>
                                        </List>
                                    </Grid>
                                    : <></>
                            }
                            <Grid item xs={12} sx={{ marginTop: "20px", marginLeft: "20px", marginBottom: "40px" }}>
                                <Button variant="outlined" component="label" startIcon={<FileUploadIcon />} className={classes.uploadButton} disabled={disableButtons}>Upload File
                                    <input
                                        type="file"
                                        hidden
                                        accept=".sms"
                                        onChange={onSmsFileChange}
                                    />
                                </Button>
                            </Grid>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Ontology (Optional)</Typography>
                            </Grid>
                            {
                                ttlFile ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginTop: "10px" }}>
                                        <List>
                                            <ListItem sx={{ paddingLeft: "0px" }}>
                                                <ListItemIcon><AttachFileIcon /></ListItemIcon>
                                                <ListItemText>{ttlFile.name}</ListItemText>
                                                <IconButton onClick={() => setTtlFile()}><ClearIcon /></IconButton>
                                            </ListItem>
                                        </List>
                                    </Grid>
                                    : <></>
                            }
                            <Grid item xs={12} sx={{ marginTop: "20px", marginLeft: "20px", marginBottom: "40px" }}>
                                <Button variant="outlined" component="label" startIcon={<FileUploadIcon />} className={classes.uploadButton} disabled={disableButtons}>Upload File
                                    <input
                                        type="file"
                                        hidden
                                        accept=".ttl"
                                        onChange={onTtlFileChange}
                                    />
                                </Button>
                            </Grid>
                            {
                                error ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginTop: "30px" }}>
                                        <Typography sx={{ color: 'red' }}>Please upload the required files above</Typography>
                                    </Grid>
                                    : <></>
                            }
                            <Grid item xs={12} sx={{ marginTop: "30px", marginLeft: "20px" }}>
                                <Button variant="contained" className={classes.button} onClick={handleSubmitButton} disabled={disableButtons}>Submit</Button>
                            </Grid>
                        </Grid>
                        <Grid item xs={1}>
                            <Divider orientation="vertical" />
                        </Grid>
                        <Grid item xs={7}>
                            <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>File Requirements</Typography>
                            <TableContainer>
                                <Table className={classes.table}>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>File</TableCell>
                                            <TableCell>Description</TableCell>
                                            <TableCell sx={{ width: "100px" }}>File Type</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell>Data File</TableCell>
                                            <TableCell>The file containing data for a particular table in the data model for a particular class. Can use multiple files as input.</TableCell>
                                            <TableCell>.csv</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Data Mapping</TableCell>
                                            <TableCell>SMS file containing the mapping between the data file and the ontology.</TableCell>
                                            <TableCell>.sms</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Ontology <span style={{ fontStyle: 'italic' }}>(Optional)</span></TableCell>
                                            <TableCell>The existing ontology in Turtle format. If no file is specified, the existing ontology in the knowledge graph will be used.</TableCell>
                                            <TableCell>.ttl</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Grid>
                    </Grid>
                    : <></>
            }
        </>
    );
}

export default DataLoadStardog;