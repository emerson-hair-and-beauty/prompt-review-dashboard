import { Box, Container, Divider, Typography } from "@mui/material";
import TabsComponent from "@/components/tabs/Tabs";
export default function Hero() {
  return (
    <Box sx={{ mt: 10, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Prompt Review Dashboard For Concierge Multi-Agent AI System
      </Typography>
      <Typography>
        This internal dashboard is designed to help non-technical stakeholders
        review and validate prompt inputs, model outputs, and product search
        behavior. Use this tool to monitor AI responses and ensure they meet the
        desired standards.
      </Typography>
    </Box>
  );
}
