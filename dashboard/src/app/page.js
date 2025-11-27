"use client";

import Hero from "@/components/hero/Hero";
import { Box, Container, Divider, Typography } from "@mui/material";
import TabsComponent from "@/components/tabs/Tabs";

export default function HomesPage() {
  return (
    <Container>
      
      <Hero />
      <Divider sx={{ my: 4 }} />
      <TabsComponent />
    </Container>
  );
}
