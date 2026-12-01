import React from "react";
import Layout from "../components/Layout/Layout";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import MailIcon from "@mui/icons-material/Mail";
import CallIcon from "@mui/icons-material/Call";
import { Box, Container, Grid, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

const contactCards = [
  {
    icon: <SupportAgentIcon sx={{ fontSize: 34, color: "#7A1C24" }} />,
    title: "Toll-Free Helpline",
    value: "1800-00-0000",
    sub: "Available 6:00 AM – 8:30 PM",
  },
  {
    icon: <MailIcon sx={{ fontSize: 34, color: "#7A1C24" }} />,
    title: "Email Us",
    value: "kuladeivam@gmail.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: <CallIcon sx={{ fontSize: 34, color: "#7A1C24" }} />,
    title: "Temple Office",
    value: "1234567890",
    sub: "For Pooja & Event bookings",
  },
];

export default function Contact() {
  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "320px", md: "400px" },
          backgroundImage:
            'url("https://images.pexels.com/photos/16216042/pexels-photo-16216042/free-photo-of-hindu-gods-figurines.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(43,27,23,0.84))",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "relative", zIndex: 1, textAlign: "center", color: "#fff", padding: "0 16px" }}
        >
          <Typography variant="overline" sx={{ color: "#D4AF37", fontWeight: 700, letterSpacing: 2 }}>
            Get In Touch
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: "2.2rem", md: "3.2rem" }, mb: 1 }}>
            Contact Us
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 560, mx: "auto" }}>
            Reach out for pooja bookings, darshan timings, donations, or temple inquiries.
          </Typography>
        </motion.div>
      </Box>

      {/* Contact Cards */}
      <Box sx={{ bgcolor: "#FAF7F2", py: 7 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
              Contact Details
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              We are here to assist devotees with all temple services.
            </Typography>
          </Box>

          <Grid container spacing={3} justifyContent="center">
            {contactCards.map((item, idx) => (
              <Grid item xs={12} sm={6} md={4} key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "100%" }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      height: "100%",
                      textAlign: "center",
                      borderRadius: "18px",
                      bgcolor: "#fff",
                      border: "1px solid rgba(212, 175, 55, 0.35)",
                      boxShadow: "0 8px 24px rgba(43, 27, 23, 0.06)",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 16px 36px rgba(122, 28, 36, 0.12)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        bgcolor: "rgba(212, 175, 55, 0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#7A1C24", mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: "#2B1B17", mb: 0.5 }}>
                      {item.value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {item.sub}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Layout>
  );
}
