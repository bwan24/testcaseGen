import React, { useState, useEffect } from "react";
import { createUseStyles } from "react-jss";
import {
  Typography,
  Box,
  Avatar
} from "@mui/material";
import "../../App.css"

const useStyles = createUseStyles({
  footer: {
    position: "fixed",
    left: 0,
    bottom: 0,
    width: "100%",
    height: "10%",
    display: 'flex',
    justifyContent: 'right',
  },
  box: {
    border: "1px solid gray",
    borderRadius: "20px",
    backgroundColor: 'white',
    boxShadow: "2px 4px 12px #00000014",
    position: 'absolute',
    width: "190px",
    bottom: "75px",
    right: "40px",
    "&:hover": {
      cursor: 'pointer'
    },
  },
  avatar: {
    display: 'flex',
    justifyContent: 'right',
    "&:hover": {
      cursor: 'pointer'
  },
  }
})

function ChatBotFooter(props) {
  const classes = useStyles();

  return (
    <Box className={classes.footer}>
      <Box sx={{ marginRight: "20px" }} className="bot-bounce" onClick={() => props.setOpenChat(true)}>
        <Box className={classes.box}>
          <Typography sx={{ padding: "10px" }}>Hello! How can I help?</Typography>
        </Box>
        <Box className={classes.avatar}>
          <Avatar sx={{ width: "80px", height: "80px", boxShadow: "2px 4px 12px #00000014", }}><img src={require("../../botIcon3.png")} style={{ width: "75px", height: "75px" }}></img></Avatar>
        </Box>
      </Box>
    </Box>
  );
}

export default ChatBotFooter;