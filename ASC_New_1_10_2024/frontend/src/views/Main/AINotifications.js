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
  //   Accordion,
  //   AccordionSummary,
  //   AccordionDetails,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
// import SqlCodeDisplay from "./SqlCodeDisplay";
import "../../prism.css";
import dayjs from "dayjs";
import { RED } from "../../Constants";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AnimatedAgentDisplay from "./AnimatedAgentDisplay";
// import RegularAgentDisplay from "./RegularAgentDisplay";

const useStyles = createUseStyles({
  container: {
    padding: "30px",
    height: "60%",
    marginBottom: "100px",
  },
  list: {
    backgroundColor: "white",
    boxShadow: "2px 4px 12px #00000014",
    width: "25%",
    paddingTop: "0px",
    paddingBottom: "0px",
    height: "fit-content",
    border: "1px solid gray",
  },
  agentContainer: {
    width: "50%",
    height: "inherit",
    border: "1px solid gray",
    borderRadius: "5px",
    padding: "20px",
    overflowX: "hidden",
    "&::-webkit-scrollbar": {
      display: "none",
    },
    backgroundColor: "white",
    boxShadow: "2px 4px 12px #00000014",
  },
  boldText: {
    fontWeight: "bold",
    marginTop: "20px",
  },
  title: {
    fontWeight: "bold",
  },
  alertDetailsBox: {
    backgroundColor: "white",
    width: "75%",
    padding: "30px",
    overflowY: "auto",
    maxHeight: "450px",
    minHeight: "450px",
  },
  avatar: {
    width: "45px",
    height: "45px",
  },
  impactText: {
    marginTop: "15px",
    fontWeight: "bold",
    color: "red",
  },
  recommendationText: {
    marginTop: "15px",
    fontWeight: "bold",
    color: "blue",
  },
  tableBorder: {
    borderCollapse: "collapse",
  },
});

function AINotifications(props) {
  const classes = useStyles();
  const impactAgent = require("./ImpactFiles/Quantity Produced/Impact.json");
  const recommendationAgent = require("./ImpactFiles/Quantity Produced/Recommendation.json");
  const animationFlag = props.animationFlag;

  const handleListItemClick = (event, index) => {
    props.setSelectedIndex(index);
    props.setTabValue(0);
    props.setAnimationFlag(false);
  };

  return (
    <Box className={classes.container}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4" className={classes.title}>
          AI Notifications
        </Typography>
        <Typography variant="h6">{dayjs().format("MMMM D, YYYY")}</Typography>
      </Box>
      <Stack direction="row" spacing={2} sx={{ marginTop: "25px" }}>
        <List className={classes.list}>
          {props.displayNewAlert ? (
            <ListItemButton
              className={classes.listItemButton}
              selected={props.selectedIndex === 1}
              onClick={(event) => handleListItemClick(event, 1)}
            >
              <ListItemAvatar>
                <Avatar
                  sx={{ width: "45px", height: "45px", backgroundColor: RED }}
                >
                  <ErrorOutlineIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary="Production Schedule Change Event Trigger"
                secondary={props.alertTitle.split("Worker")[0]}
                sx={{ color: RED }}
              />
            </ListItemButton>
          ) : (
            <></>
          )}
          <ListItemButton
            className={classes.listItemButton}
            selected={props.selectedIndex === 0}
            onClick={(event) => handleListItemClick(event, 0)}
          >
            <ListItemAvatar>
              <Avatar className={classes.avatar}>
                <NotificationsIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary="Lacking Materials Event Trigger"
              secondary="7:45 AM"
            />
          </ListItemButton>
          <Divider />
          <ListItemButton className={classes.listItemButton}>
            <ListItemAvatar>
              <Avatar className={classes.avatar}>
                <NotificationsIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary="Production Line Down Event Trigger"
              secondary="6:15 AM"
            />
          </ListItemButton>
          <Divider />
          <ListItemButton className={classes.listItemButton}>
            <ListItemAvatar>
              <Avatar className={classes.avatar}>
                <NotificationsIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary="Production Schedule Change Event Trigger"
              secondary="5:35 AM"
            />
          </ListItemButton>
        </List>
        {
          // Placeholder late trailer notification
          props.selectedIndex === 0 ? (
            <>
              <Box className={classes.alertDetailsBox}>
                <Stack direction="row" spacing={2}>
                  {/* Impact Agent */}
                  <Box className={classes.agentContainer}>
                    <Stack
                      direction="row"
                      spacing={3}
                      sx={{ marginBottom: "20px" }}
                    >
                      <Avatar sx={{ width: "45px", height: "45px" }}>
                        <img
                          src={require("../../botIcon1.png")}
                          style={{ width: "35px", height: "35px" }}
                          alt="impact agent bot"
                        />
                      </Avatar>
                      <Typography
                        sx={{
                          fontSize: "20px",
                          paddingTop: "5px",
                          fontWeight: "bold",
                        }}
                      >
                        Impact Agent
                      </Typography>
                    </Stack>
                    <Typography>
                      <span className={classes.impactText}>Shortage: </span>{" "}
                      5,000 units of Chip-A shortage (50% of monthly
                      requirement). Affects Products X & Y.
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.impactText}>
                        Prioritization:
                      </span>
                      Protect high-priority orders & high-margin products.
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.impactText}>
                        Impacted Orders (Next 2 Weeks):
                      </span>
                      <br />
                      <table border="1" className={classes.tableBorder}>
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Product</th>
                            <th>Units Affected</th>
                            <th>Original Due Date</th>
                            <th>New Due Date (Est.)</th>
                            <th>Delay (Days)</th>
                            <th>Priority</th>
                            <th>Est. Loss</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>ORD007</td>
                            <td>Product X</td>
                            <td>800</td>
                            <td>Oct-18</td>
                            <td>Oct-25</td>
                            <td>7</td>
                            <td>High</td>
                            <td>$11,200 (Penalty + Risk)</td>
                          </tr>
                          <tr>
                            <td>ORD008</td>
                            <td>Product Y</td>
                            <td>600</td>
                            <td>Oct-20</td>
                            <td>Oct-27</td>
                            <td>7</td>
                            <td>Medium</td>
                            <td>$6,300</td>
                          </tr>
                          <tr>
                            <td>ORD009</td>
                            <td>Product X</td>
                            <td>400</td>
                            <td>Oct-22</td>
                            <td>Oct-29</td>
                            <td>7</td>
                            <td>Low</td>
                            <td>$4,400</td>
                          </tr>
                        </tbody>
                      </table>
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.impactText}>
                        Impacted Orders (Next 2 Weeks):
                      </span>
                      $21,900 potential loss. Order fulfillment rate drops to
                      65%.
                    </Typography>
                  </Box>
                  {/* Recommendation Agent */}
                  <Box className={classes.agentContainer}>
                    <Stack
                      direction="row"
                      spacing={3}
                      sx={{ marginBottom: "20px" }}
                    >
                      <Avatar sx={{ width: "45px", height: "45px" }}>
                        <img
                          src={require("../../botIcon2.png")}
                          style={{ width: "35px", height: "35px" }}
                          alt="recommendation agent bot"
                        />
                      </Avatar>
                      <Typography
                        sx={{
                          fontSize: "20px",
                          paddingTop: "5px",
                          fontWeight: "bold",
                        }}
                      >
                        Recommendation Agent
                      </Typography>
                    </Stack>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.recommendationText}>
                        Generated Options:{" "}
                      </span>
                      <br />
                      <table border="1" className={classes.tableBorder}>
                        <thead>
                          <tr>
                            <th>Option</th>
                            <th>Description</th>
                            <th>Cost</th>
                            <th>Avoided Loss</th>
                            <th>Net Gain</th>
                            <th>ROI</th>
                            <th>Risk</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Option 1 (Reschedule)</td>
                            <td>Delay low-priority orders only</td>
                            <td>$0</td>
                            <td>$4,400</td>
                            <td>$78,100</td>
                            <td>∞</td>
                            <td>High (Key client ORD007 delayed)</td>
                          </tr>
                          <tr>
                            <td>Option 2 (Emergency Buy)**</td>
                            <td>
                              Source 3,000 units spot market @ 30% premium
                            </td>
                            <td>$45,000</td>
                            <td>$21,900</td>
                            <td>$55,900</td>
                            <td>1.24x</td>
                            <td>Medium (Supply reliability 80%)</td>
                          </tr>
                          <tr>
                            <td>Option 3 (Safety Stock + Alternate)</td>
                            <td>
                              Use 2,000 safety stock + Substitute 1,000 units
                              with Chip-B (lower performance)
                            </td>
                            <td>$8,000 (Sub validation + logistics)</td>
                            <td>$18,000</td>
                            <td>$82,000</td>
                            <td>10.25x</td>
                            <td>Low</td>
                          </tr>
                        </tbody>
                      </table>
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.recommendationText}>
                        Recommended Action:{" "}
                      </span>
                      Option 3 (Safety Stock + Alternate).
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.recommendationText}>
                        Reason:{" "}
                      </span>
                      Highest net gain ($82,000) & ROI (10.25x). Protects 92% of
                      order value. Low risk.
                    </Typography>
                    <Typography sx={{ marginTop: "15px" }}>
                      <span className={classes.recommendationText}>
                        Action:{" "}
                      </span>
                      Release safety stock; validate Chip-B substitution for
                      1,000 units of Product Y; expedite supplier recovery.
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </>
          ) : // Low worker count notification
          props.selectedIndex === 1 ? (
            <Box className={classes.alertDetailsBox}>
              {/* {animationFlag ? (
                <AnimatedAgentDisplay
                  impactAgent={impactAgent}
                  recommendationAgent={recommendationAgent.output}
                />
              ) : (
                <RegularAgentDisplay
                  impactAgent={impactAgent}
                  recommendationAgent={recommendationAgent.output}
                />
              )} */}
              <Stack direction="row" spacing={2}>
                {/* Impact Agent */}
                <Box className={classes.agentContainer}>
                  <Stack
                    direction="row"
                    spacing={3}
                    sx={{ marginBottom: "20px" }}
                  >
                    <Avatar sx={{ width: "45px", height: "45px" }}>
                      <img
                        src={require("../../botIcon1.png")}
                        style={{ width: "35px", height: "35px" }}
                        alt="impact agent bot"
                      />
                    </Avatar>
                    <Typography
                      sx={{
                        fontSize: "20px",
                        paddingTop: "5px",
                        fontWeight: "bold",
                      }}
                    >
                      Impact Agent
                    </Typography>
                  </Stack>
                  <Typography>
                    <span className={classes.impactText}>Conflict: </span> Rush
                    order requires 700 units by Oct-11. Insufficient daily
                    capacity (500 units/day) conflicts with existing orders
                    (ORD001, ORD003).
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.impactText}>Prioritization:</span>
                    High-priority rush order (ORD005) takes precedence over
                    lower-priority orders.
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.impactText}>
                      IImpacted Orders:
                    </span>
                    <br />
                    ORD003 (Low Priority): Delayed 2 days → Loss: $1,600
                    (penalty) + $2,000 (risk) = $3,600
                    <br /> ORD002 (Medium Priority): Delayed 1 day → Loss: $500
                    (penalty) + $2,000 (risk) = $2,500
                    <br />
                    <table border="1" className={classes.tableBorder}>
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Product</th>
                          <th>Units Affected</th>
                          <th>Original Due Date</th>
                          <th>New Due Date (Est.)</th>
                          <th>Delay (Days)</th>
                          <th>Priority</th>
                          <th>Est. Loss</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>ORD008</td>
                          <td>Product Y</td>
                          <td>600</td>
                          <td>Oct-20</td>
                          <td>Oct-27</td>
                          <td>7</td>
                          <td>Medium</td>
                          <td>$6,300</td>
                        </tr>
                        <tr>
                          <td>ORD009</td>
                          <td>Product X</td>
                          <td>400</td>
                          <td>Oct-22</td>
                          <td>Oct-29</td>
                          <td>7</td>
                          <td>Low</td>
                          <td>$4,400</td>
                        </tr>
                      </tbody>
                    </table>
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.impactText}>Total Impact:</span>
                    $6,100 potential loss + Reduced customer satisfaction
                  </Typography>
                </Box>
                {/* Recommendation Agent */}
                <Box className={classes.agentContainer}>
                  <Stack
                    direction="row"
                    spacing={3}
                    sx={{ marginBottom: "20px" }}
                  >
                    <Avatar sx={{ width: "45px", height: "45px" }}>
                      <img
                        src={require("../../botIcon2.png")}
                        style={{ width: "35px", height: "35px" }}
                        alt="recommendation agent bot"
                      />
                    </Avatar>
                    <Typography
                      sx={{
                        fontSize: "20px",
                        paddingTop: "5px",
                        fontWeight: "bold",
                      }}
                    >
                      Recommendation Agent
                    </Typography>
                  </Stack>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.recommendationText}>
                      Generated Options:{" "}
                    </span>
                    <br />
                    <span className={classes.recommendationText}>
                      Option 1 (Reschedule):{" "}
                    </span>
                    Accept delays. Cost: $0. Net Gain: $63,900. Risk: High
                    customer churn.
                    <br />
                    <span className={classes.recommendationText}>
                      Option 2 (Transfer):{" "}
                    </span>
                    Source 400 units from Thailand factory. Cost: $6,500. Avoids
                    $6,100 loss. Net Gain: $69,600 (ROI 10.7x). Risk: Low (10%
                    delay chance).
                    <br />
                    <span className={classes.recommendationText}>
                      Option 3 (Overtime):{" "}
                    </span>{" "}
                    Increase capacity. Cost: $11,000. Net Gain: $65,100 (ROI
                    6.9x). Risk: Low.
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.recommendationText}>
                      Recommended Action:{" "}
                    </span>
                    Option 2 (Transfer).
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.recommendationText}>Reason: </span>
                    Highest net gain ($69,600) & ROI (10.7x). Controllable risk.
                    Uses available inventory.
                  </Typography>
                  <Typography sx={{ marginTop: "15px" }}>
                    <span className={classes.recommendationText}>Action: </span>
                    Transfer 400 units from Thailand; produce 300 units locally.
                    Monitor shipment.
                  </Typography>
                </Box>
              </Stack>
            </Box>
          ) : (
            <></>
          )
        }
      </Stack>
    </Box>
  );
}

export default AINotifications;
