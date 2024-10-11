import React, { useState } from "react";
import axios from 'axios'
import { createUseStyles } from "react-jss";
import {
    Box,
    Typography,
    CircularProgress,
    Grid,
    Button,
    Backdrop,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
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
import { CORE_PURPLE, CORE_PURPLE_2, HOVER_COLOR, LIGHT_GRAY } from "../../Constants";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ClearIcon from '@mui/icons-material/Clear';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import DownloadIcon from '@mui/icons-material/Download';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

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
        },
        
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

function OntologyDesign() {
    const classes = useStyles();
    const [loading, setLoading] = useState(false)
    const [baselineOntologyFile, setBaselineOntologyFile] = useState()
    const [changeFile, setChangeFile] = useState()
    const [disableButtons, setDisabledButtons] = useState(false)
    const [error, setError] = useState(false)
    const [outputFile, setOutputFile] = useState("")

    const handleSubmitButton = (event) => {
        event.preventDefault()

        // catches error for when submit is clicked without the required files uploaded
        if (!baselineOntologyFile || !changeFile) {
            setError(true)
        } else {
            setLoading(true)
            setDisabledButtons(true)
            setError(false)

            const formData = new FormData();
            formData.append("baseline", baselineOntologyFile);
            formData.append("changeFile", changeFile)
            console.log("SUBMIT BODY:")
            console.log([...formData.entries()])

            // Request made to the backend api
            axios.post(process.env.REACT_APP_API_URL + "/api/uploadfile", formData)
                .then(response => {
                    console.log("API RESPONSE (Enhance Ontology):")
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
        link.download = 'newOntology.ttl'
        link.href = file
        link.click()
    }

    const onBaselineOntologyFileChange = (event) => {
        if (event.target.files.length !== 0) {
            setBaselineOntologyFile(event.target.files[0])
        }
    }

    const onChangeFileChange = (event) => {
        if (event.target.files.length !== 0) {
            setChangeFile(event.target.files[0])
        }
    }

    return (
        <>
            <Grid container spacing={2}>
                {
                    !outputFile ?
                        <Grid item xs={8}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }} id="title">Ontology Design</Typography>
                            <Typography>Upload a baseline ontology and data model files to update the existing ontology design</Typography>
                        </Grid>
                        :
                        <>
                            <Grid item xs={8}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: "5px" }}>New Ontology</Typography>
                                <Stack direction="row" spacing={1}>
                                    <CheckCircleOutlineIcon sx={{ marginRight: "10px", color: 'green', width: "50px", height: "50px" }} />
                                    <Box>
                                        <Typography>The ontology has been successfully extended with the given Turtle and CSV files. See below for ontology visualization and .ttl file details.</Typography>
                                        <Typography>The new ontology can be downloaded and used to create a new data load mapping.</Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                            <Grid item xs={4}>
                                <Box sx={{ display: "flex", alignItems: "right", justifyContent: "right", marginBottom: "10px", gap: "10px" }}>
                                    <Button variant="contained" className={classes.button} onClick={() => handleDownloadButton()} startIcon={<DownloadIcon />}>Download</Button>
                                    <Button variant="contained" className={classes.button} onClick={() => window.location.reload()} startIcon={<RestartAltIcon />}>Restart</Button>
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
                    <Grid container spacing={2} sx={{ marginTop: '30px', marginBottom: '20px' }} >
                        <Grid item xs={4}>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Baseline Ontology</Typography>
                            </Grid>
                            {
                                baselineOntologyFile ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                        <List>
                                            <ListItem sx={{ paddingLeft: "0px" }}>
                                                <ListItemIcon><AttachFileIcon /></ListItemIcon>
                                                <ListItemText>{baselineOntologyFile.name}</ListItemText>
                                                <IconButton onClick={() => setBaselineOntologyFile()}><ClearIcon /></IconButton>
                                            </ListItem>
                                        </List>
                                    </Grid>
                                    : <></>
                            }
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "40px" }}>
                                <Button variant="outlined" component="label" startIcon={<FileUploadIcon />} className={classes.uploadButton} disabled={disableButtons}>Upload File
                                    <input
                                        type="file"
                                        hidden
                                        accept=".ttl"
                                        onChange={onBaselineOntologyFileChange}
                                    />
                                </Button>
                            </Grid>
                            <Grid item xs={12} sx={{ marginLeft: "20px", marginBottom: "10px" }}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: "18px" }}>Data Model</Typography>
                            </Grid>
                            {
                                changeFile ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginTop: "10px" }}>
                                        <List>
                                            <ListItem sx={{ paddingLeft: "0px" }}>
                                                <ListItemIcon><AttachFileIcon /></ListItemIcon>
                                                <ListItemText>{changeFile.name}</ListItemText>
                                                <IconButton onClick={() => setChangeFile()}><ClearIcon /></IconButton>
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
                                        accept=".csv"
                                        onChange={onChangeFileChange}
                                    />
                                </Button>
                            </Grid>
                            {
                                error ?
                                    <Grid item xs={12} sx={{ marginLeft: "20px", marginTop: "30px" }}>
                                        <Typography sx={{ color: 'red' }}>Please upload the two required files above</Typography>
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
                                            <TableCell>Baseline Ontology</TableCell>
                                            <TableCell>The existing ontology in Turtle format which needs to be enhanced to accommodate any data model changes.</TableCell>
                                            <TableCell>.ttl</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Data Model</TableCell>
                                            <TableCell>The file with data model changes (e.g. changes in table structures, addition of new tables, etc.).</TableCell>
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
                        <Box sx={{ marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>
                            {/* TO DO: Update src url to actual image file location */}
                            <img src={require("../../ExampleOntologyPic.png")} alt="graph ontology"/>
                        </Box>
                        <Accordion sx={{ marginTop: "20px", backgroundColor: LIGHT_GRAY }}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ fontWeight: 'bold' }}>Expand for the Turtle file</AccordionSummary>
                            <AccordionDetails>
                                <Typography variant="p" sx={{ whiteSpace: "pre-line" }}>{outputFile}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    </Grid>
            }
        </>
    );
}

export default OntologyDesign;