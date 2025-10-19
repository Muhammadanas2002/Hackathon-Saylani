import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

// ✅ Icon imports (case-sensitive!)
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import PsychologyIcon from "@mui/icons-material/Psychology";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const LandingPage = () => {
  return (
    <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh" }}>
      {/* ================= HEADER ================= */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <HealthAndSafetyIcon color="primary" sx={{ fontSize: 30, mr: 1 }} />
            <Typography
              variant="h6"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              HealthMate
            </Typography>
          </Box>

          <Box>
            <Button component={RouterLink} to="/login" sx={{ mr: 1 }}>
              Login
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              sx={{ borderRadius: 2 }}
            >
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* ================= HERO SECTION ================= */}
      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          color="primary"
          gutterBottom
        >
          Your Health, Simplified with AI 🩺
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Upload your medical reports and get instant AI-powered insights in
          English & Roman Urdu.
        </Typography>
        <Button
          component={RouterLink}
          to="/register"
          size="large"
          variant="contained"
          sx={{ borderRadius: 3, px: 4, py: 1.5 }}
        >
          Get Started
        </Button>

        <Box
          component="img"
          src="https://cdn.dribbble.com/users/174479/screenshots/11917066/media/25b0b2823aebedc22a3e60a6ff6c5927.png"
          alt="Health illustration"
          sx={{
            width: "100%",
            maxWidth: 700,
            mt: 6,
            borderRadius: 4,
            boxShadow: 3,
          }}
        />
      </Container>

      {/* ================= FEATURES SECTION ================= */}
      <Container sx={{ py: 8 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          color="primary"
          gutterBottom
        >
          How HealthMate Helps You
        </Typography>

        <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
          {[
            {
              icon: <CloudUploadIcon color="primary" sx={{ fontSize: 40 }} />,
              title: "Upload Reports",
              desc: "Easily upload PDFs, images, or lab reports securely.",
            },
            {
              icon: <PsychologyIcon color="primary" sx={{ fontSize: 40 }} />,
              title: "AI Summary",
              desc: "Get instant, simple explanations of your reports in English & Roman Urdu.",
            },
            {
              icon: <HelpOutlineIcon color="primary" sx={{ fontSize: 40 }} />,
              title: "Doctor Questions",
              desc: "Know exactly what to ask your doctor during your visit.",
            },
          ].map((feature, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card
                sx={{
                  textAlign: "center",
                  borderRadius: 3,
                  py: 4,
                  px: 2,
                  height: "100%",
                  transition: "0.3s",
                  "&:hover": { transform: "translateY(-6px)", boxShadow: 6 },
                }}
                elevation={3}
              >
                {feature.icon}
                <CardContent>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ================= FOOTER ================= */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          py: 3,
          textAlign: "center",
          mt: 6,
        }}
      >
        <Typography variant="body1" fontWeight="bold">
          HealthMate © {new Date().getFullYear()} | Sehat ka Smart Dost 💙
        </Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;
