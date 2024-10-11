import React, { useState } from "react";
import { createUseStyles } from "react-jss";
import axios from "axios";
import {
    Box,
    Typography,
    CircularProgress,
    Grid,
    Button,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Backdrop,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Stack
} from "@mui/material";
import { CORE_PURPLE, CORE_PURPLE_2, LIGHT_GRAY, HOVER_COLOR } from "../../Constants";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ClearIcon from '@mui/icons-material/Clear';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const useStyles = createUseStyles({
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

function DataLoadMap(props) {
    const classes = useStyles();
    const [loading, setLoading] = useState(false)
    const [csvFiles, setCsvFiles] = useState({})
    const [ttlFile, setTtlFile] = useState()
    const [disableButtons, setDisabledButtons] = useState(false)
    const [error, setError] = useState(false)
    const [outputFile, setOutputFile] = useState()

    const handleSubmitButton = (event) => {
        event.preventDefault()

        // catches error for when submit is clicked without the required files uploaded
        if (Object.keys(csvFiles).length < 0 || !ttlFile) {
            setError(true)
        } else {
            setLoading(true)
            setDisabledButtons(true)
            setError(false)

            const formData = new FormData();
            if (Object.keys(csvFiles).length === 1) {
                formData.append("csvFile0", csvFiles[0])
            } else { // Handles multiple csv file uploads
                for (var key in csvFiles) {
                    formData.append("csvFile" + key, csvFiles[key])
                }

            }
            formData.append("ttl", ttlFile)
            console.log("SUBMIT BODY:")
            console.log([...formData.entries()])

            // Request made to the backend api
            // Send formData object
            axios.post(process.env.REACT_APP_API_URL + "/api/uploadttlandcsvfiles", formData)
                .then(response => {
                    console.log("API RESPONSE (Data Mapping):")
                    console.log(response)
                    setLoading(false)
                    setOutputFile(response.data)
                })
                .catch((e) => {
                    console.log(e)
                })
        }
    }

    const handleDownloadButton = () => {
        var output = []
        output.push(outputFile)
        var file = window.URL.createObjectURL(new Blob(output))
        const link = document.createElement("a")
        link.download = 'newDataMapping.sms'
        link.href = file
        link.click()
    }

    const onCsvFileChange = (event) => {
        let newFiles = event.target.files
        setCsvFiles(event.target.files[0])
        if (newFiles !== 0) {
            if (Object.keys(csvFiles).length > 0) { // append new files if there are files already uploaded
                let temp = csvFiles
                let count = Object.keys(csvFiles).length - 1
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
                <ListItemText>{csvFiles[key].name}</ListItemText>
                <IconButton onClick={() => handleRemoveCsv(key)}><ClearIcon /></IconButton>
            </ListItem>
        )
    })

    const resetState = () => {
        setOutputFile()
        setCsvFiles({})
        setTtlFile()
        setDisabledButtons(false)
    }

    return (
        <>
            <Grid container spacing={2}>
                {
                    !outputFile ?
                        <Grid item xs={8}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }} id="title">Data Load Mapping</Typography>
                            <Typography>Upload an ontology and data model to create a new data mapping</Typography>
                        </Grid>
                        :
                        <>
                            <Grid item xs={8}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>New Mapping</Typography>
                                <Stack direction="row" spacing={1}>
                                    <CheckCircleOutlineIcon sx={{ marginRight: "10px", color: 'green', width: "50px", height: "50px" }} />
                                    <Box>
                                        <Typography>The data mapping has been successfully completed with the given Turtle and CSV files. Click below to see .sms file details.</Typography>
                                        <Typography>The new data mapping can be downloaded and used to upload new data into Stardog.</Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                            <Grid item xs={4}>
                                <Box sx={{ display: "flex", alignItems: "right", justifyContent: "right", marginBottom: "10px", gap: "10px" }}>
                                    <Button variant="contained" className={classes.button} onClick={() => handleDownloadButton()} startIcon={<DownloadIcon />}>Download</Button>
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
                    <Grid container spacing={2} sx={{ marginTop: '30px', marginBottom: '20px' }}>
                        <Grid item xs={4}>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Ontology</Typography>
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
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Data File</Typography>
                            </Grid>
                            {
                                csvFiles ?
                                    // For multiple file uploads 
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
                                            <TableCell>Ontology</TableCell>
                                            <TableCell>The existing ontology file.</TableCell>
                                            <TableCell>.ttl</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Data File</TableCell>
                                            <TableCell>The file containing data for a particular table in the data model for a particular class. Can take multiple files as input.</TableCell>
                                            <TableCell>.csv</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Grid>
                    </Grid>
                    :
                    // Placeholder for graph image
                    <Grid item xs={12} sx={{ marginTop: "30px" }}>
                        <Accordion sx={{ marginTop: "20px", backgroundColor: LIGHT_GRAY }}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontFamily: 'Roboto', fontWeight: 'bold' }}>Expand for the SMS file</AccordionSummary>
                            <AccordionDetails>
                                <Typography variant="p" sx={{ whiteSpace: "pre-line" }}>{outputFile}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    </Grid>
            }
        </>
    );
}

export default DataLoadMap;