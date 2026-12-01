import React from "react";
import Layout from "../components/Layout/Layout";
import { Box, Container, Grid, Paper, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Banner from "../images/banner.jpg";
import AboutImg from "../images/about-1-332x539.jpg";

const pillars = [
  {
    title: "Ancient Heritage",
    desc: "Rooted in centuries-old Tamil Agamic traditions, preserving sacred Dravidian architecture and spiritual lineage.",
  },
  {
    title: "Daily Poojas & Sevas",
    desc: "Six-time daily rituals, abhishekams, and special festival archanas performed with utmost devotion.",
  },
  {
    title: "Annadhanam & Seva",
    desc: "Serving sacred meals to visiting devotees and uplifting the community through charity and cultural events.",
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "320px", md: "400px" },
          backgroundImage: `url(${Banner})`,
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
            Our Heritage
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: "2.2rem", md: "3.2rem" }, mb: 1 }}>
            About Thirukkovil
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 600, mx: "auto" }}>
            A timeless sanctuary of faith, ancestral blessings, and spiritual harmony.
          </Typography>
        </motion.div>
      </Box>

      {/* Story Section */}
      <Box sx={{ bgcolor: "#FAF7F2", py: 7, overflowX: "hidden" }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  component="img"
                  src={AboutImg}
                  alt="Thirukkovil"
                  sx={{
                    width: "100%",
                    maxHeight: 460,
                    objectFit: "cover",
                    borderRadius: "18px",
                    border: "2px solid rgba(212, 175, 55, 0.45)",
                    boxShadow: "0 14px 36px rgba(43, 27, 23, 0.14)",
                    display: "block",
                  }}
                />
              </motion.div>
            </Grid>

            <Grid item xs={12} md={7}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Typography variant="overline" sx={{ color: "#B8860B", fontWeight: 700, letterSpacing: 1.5 }}>
                  Sacred Legacy
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", mb: 2 }}>
                  A Bridge Between Generations &amp; The Divine
                </Typography>
                <Typography variant="body1" sx={{ color: "#2B1B17", lineHeight: 1.8, mb: 2 }}>
                  Thirukkovil stands as a beacon of ancestral grace and spiritual peace. For generations, families have gathered here to seek protection, gratitude, and blessings for auspicious beginnings.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3 }}>
                  From serene morning abhishekams to vibrant annual festivals, every ritual is conducted according to traditional Vedic and Agamic scriptures, welcoming devotees from all walks of life.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Button
                    component={Link}
                    to="/pooja"
                    variant="contained"
                    sx={{
                      bgcolor: "#7A1C24",
                      color: "#fff",
                      borderRadius: "999px",
                      px: 3.5,
                      py: 1,
                      fontWeight: 600,
                      textTransform: "none",
                      "&:hover": { bgcolor: "#5e141b" },
                    }}
                  >
                    Explore Poojas
                  </Button>
                  <Button
                    component={Link}
                    to="/contact"
                    variant="outlined"
                    sx={{
                      borderColor: "#7A1C24",
                      color: "#7A1C24",
                      borderRadius: "999px",
                      px: 3.5,
                      py: 1,
                      fontWeight: 600,
                      textTransform: "none",
                      "&:hover": { bgcolor: "rgba(122, 28, 36, 0.08)", borderColor: "#7A1C24" },
                    }}
                  >
                    Visit &amp; Contact
                  </Button>
                </Box>
              </motion.div>
            </Grid>
          </Grid>

          {/* 3 Pillars */}
          <Box sx={{ mt: 8 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", textAlign: "center", mb: 4 }}>
              Our Core Pillars
            </Typography>
            <Grid container spacing={3}>
              {pillars.map((item, idx) => (
                <Grid item xs={12} md={4} key={item.title}>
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
                        p: 3.5,
                        height: "100%",
                        borderRadius: "18px",
                        bgcolor: "#fff",
                        border: "1px solid rgba(212, 175, 55, 0.35)",
                        boxShadow: "0 8px 24px rgba(43, 27, 23, 0.06)",
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.75 }}>
                        {item.desc}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
}
