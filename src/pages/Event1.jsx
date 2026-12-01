import React from "react";
import Layout from "../components/Layout/Layout";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const rows = [
  { name: "Archana", location: "Temple", price: 50 },
  { name: "Archana Special (During Festivals)", location: "Temple", price: 100 },
  { name: "Bhumi Pooja", location: "Temple", price: 100 },
  { name: "Car Pooja", location: "Temple", price: 100 },
  { name: "Navagraha Pooja", location: "Temple", price: 100 },
];

export default function Event1() {
  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "320px", md: "400px" },
          backgroundImage:
            'url("https://images.pexels.com/photos/5872616/pexels-photo-5872616.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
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
            background: "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(43,27,23,0.82))",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "relative", zIndex: 1, textAlign: "center", color: "#fff", padding: "0 16px" }}
        >
          <Typography variant="overline" sx={{ color: "#D4AF37", fontWeight: 700, letterSpacing: 2 }}>
            Sacred Gatherings
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: "2.2rem", md: "3.2rem" } }}>
            Temple Events
          </Typography>
        </motion.div>
      </Box>

      {/* Main Content */}
      <Box sx={{ bgcolor: "#FAF7F2", py: 7, overflowX: "hidden" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  component="img"
                  src="https://media.istockphoto.com/id/181146020/photo/ancient-stone-chariot-temple-kallina-ratha-hampi-india.jpg?s=612x612&w=0&k=20&c=wR-Qts5_ukOrPofvEGTzdChCN2VpejOIbfkk6DpJ7z0="
                  alt="Temple Event"
                  sx={{
                    width: "100%",
                    borderRadius: "18px",
                    border: "2px solid rgba(212, 175, 55, 0.4)",
                    boxShadow: "0 12px 32px rgba(43, 27, 23, 0.12)",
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
                <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", mb: 2 }}>
                  Divine Celebrations &amp; Poojas
                </Typography>
                <Typography variant="body1" sx={{ color: "#2B1B17", lineHeight: 1.8, mb: 2 }}>
                  Every time we visit a temple and have God&apos;s darshan, we feel reinvigorated, and a sense of calm descends on the storm of our thoughts.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 2 }}>
                  When we gather together with our family and friends to perform a pooja, or offer aarti, flowers, bhog to God, or unite our voices in singing kirtans or bhajans expressing our love and devotion to Him, we feel elated and uplifted.
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3 }}>
                  It is an incredible blessing to be able to visit a place of prayer and receive God&apos;s blessings, particularly on special occasions such as birthdays, anniversaries, starting a new job, or opening a new business, and several such joyous occurrences in life.
                </Typography>
                <Link
                  to="/service"
                  style={{
                    color: "#7A1C24",
                    fontWeight: 700,
                    textDecoration: "none",
                    fontSize: "1rem",
                  }}
                >
                  Click here for Pooja Items List &rarr;
                </Link>
              </motion.div>
            </Grid>
          </Grid>

          {/* Online Pooja Services & Special Poojas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Paper
              elevation={0}
              sx={{
                mt: 6,
                p: { xs: 3, md: 4 },
                borderRadius: "18px",
                bgcolor: "#fff",
                border: "1px solid rgba(212, 175, 55, 0.35)",
                boxShadow: "0 8px 28px rgba(43, 27, 23, 0.06)",
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
                Online Pooja Services
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 4 }}>
                Please call us at <strong>1800-345-1500</strong> for scheduling the Pooja&apos;s.
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 700, color: "#7A1C24", mb: 2 }}>
                Special Poojas
              </Typography>

              <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid rgba(212, 175, 55, 0.3)",
                }}
              >
                <Table aria-label="special poojas table">
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#7A1C24" }}>
                      <TableCell sx={{ color: "#fff", fontWeight: 700 }}>Pooja</TableCell>
                      <TableCell sx={{ color: "#fff", fontWeight: 700 }} align="right">Location</TableCell>
                      <TableCell sx={{ color: "#fff", fontWeight: 700 }} align="right">Price (₹)</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow
                        key={row.name}
                        sx={{
                          "&:nth-of-type(odd)": { bgcolor: "rgba(250, 247, 242, 0.6)" },
                          "&:hover": { bgcolor: "rgba(212, 175, 55, 0.08)" },
                        }}
                      >
                        <TableCell sx={{ fontWeight: 600, color: "#2B1B17" }}>{row.name}</TableCell>
                        <TableCell align="right" sx={{ color: "text.secondary" }}>{row.location}</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700, color: "#7A1C24" }}>₹{row.price}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </Layout>
  );
}
