import React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import MuiTabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import SemanticSearch from "./agents/SemanticSearch";

function a11yProps(index) {
  return {
    id: `dashboard-tab-${index}`,
    "aria-controls": `dashboard-tabpanel-${index}`,
  };
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 2 }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

export default function TabsComponent() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <MuiTabs
        value={value}
        onChange={handleChange}
        aria-label="dashboard tabs"
      >
        <Tab label="Semantic Search" {...a11yProps(0)} />
        <Tab label="Routine Generation" {...a11yProps(1)} />
        <Tab label="Orchestrator" {...a11yProps(2)} />
      </MuiTabs>

      <TabPanel value={value} index={0}>
        <SemanticSearch />
      </TabPanel>

      <TabPanel value={value} index={1}>
        <strong>Prompts</strong>
        <div>List of prompts, reviews, and actions.</div>
      </TabPanel>

      <TabPanel value={value} index={2}>
        <strong>Settings</strong>
        <div>Configuration and preferences.</div>
      </TabPanel>
    </Box>
  );
}
