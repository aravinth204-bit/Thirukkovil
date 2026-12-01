import React from "react";
import Layout from "../components/Layout/Layout";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Link } from "react-router-dom";

const poojaList = [
  { name: "Archana", location: "Temple", price: 50 },
  { name: "Archana Special (During Festivals)", location: "Temple", price: 100 },
  { name: "Bhumi Pooja", location: "Temple / Site", price: 100 },
  { name: "Car / Vehicle Pooja", location: "Temple", price: 100 },
  { name: "Ganesh Pooja", location: "Temple", price: 50 },
  { name: "Naming Ceremony", location: "Temple", price: 100 },
  { name: "New Business Pooja", location: "Temple", price: 100 },
];

export default function Pooja() {
  return (
    <Layout>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "320px", md: "400px" },
          backgroundImage:
            'url("https://images.pexels.com/photos/16233918/pexels-photo-16233918/free-photo-of-hindu-deities-figurines-decorated-with-colorful-flowers.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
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
        <Box sx={{ position: "relative", zIndex: 1, textAlign: "center", color: "#fff", px: 2 }}>
          <Typography variant="overline" sx={{ color: "#D4AF37", fontWeight: 700, letterSpacing: 2 }}>
            Sacred Offerings
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: "2.2rem", md: "3.2rem" }, mb: 1 }}>
            Pooja &amp; Seva Services
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 600, mx: "auto" }}>
            Book daily archanas, special festival poojas, and auspicious ceremonies with devotion.
          </Typography>
        </Box>
      </Box>

      {/* Pooja Table Section */}
      <Box sx={{ bgcolor: "#FAF7F2", py: 7 }}>
        <Container maxWidth="lg">
          {/* Services Content */}
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: 4, alignItems: "center", mb: 6 }}>
            <Box
              component="img"
              src="https://as2.ftcdn.net/v2/jpg/06/14/80/29/1000_F_614802907_zVdsMjj0iE2pHGC9sHXjFCG8vYLu8eDf.jpg"
              alt="Pooja Services"
              sx={{
                width: "100%",
                borderRadius: "18px",
                border: "2px solid rgba(212, 175, 55, 0.4)",
                boxShadow: "0 12px 32px rgba(43, 27, 23, 0.12)",
                display: "block",
              }}
            />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", mb: 2 }}>
                Pooja Services
              </Typography>
              <Typography variant="body1" sx={{ color: "#2B1B17", lineHeight: 1.8, mb: 2 }}>
                Every time we visit a temple and have God&apos;s darshan, we feel reinvigorated, and a sense of calm descends on the storm of our thoughts.
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 2 }}>
                When we gather together with our family and friends to perform a pooja, or offer aarti, flowers, bhog to God, or unite our voices in singing kirtans or bhajans expressing our love and devotion to Him, we feel elated and uplifted.
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 2 }}>
                It is an incredible blessing to be able to visit a place of prayer and receive God&apos;s blessings, particularly on special occasions such as birthdays, anniversaries, starting a new job, or opening a new business, and several such joyous occurrences in life.
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#7A1C24", mt: 2 }}>
                Online Pooja Services
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                Please call us at <strong>1800-345-1500</strong> for scheduling the Pooja&apos;s.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
              Seva &amp; Pooja Tariff
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              All offerings support daily temple rituals and annadhanam.
            </Typography>
          </Box>

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: "18px",
              overflow: "hidden",
              border: "1px solid rgba(212, 175, 55, 0.35)",
              boxShadow: "0 10px 30px rgba(43, 27, 23, 0.08)",
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#7A1C24" }}>
                  <TableCell sx={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }}>Pooja Name</TableCell>
                  <TableCell sx={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }}>Location</TableCell>
                  <TableCell sx={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }} align="right">
                    Donation (₹)
                  </TableCell>
                  <TableCell sx={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }} align="right">
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {poojaList.map((row) => (
                  <TableRow
                    key={row.name}
                    sx={{
                      "&:nth-of-type(odd)": { bgcolor: "rgba(250, 247, 242, 0.6)" },
                      "&:hover": { bgcolor: "rgba(212, 175, 55, 0.08)" },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: "#2B1B17" }}>{row.name}</TableCell>
                    <TableCell sx={{ color: "text.secondary" }}>{row.location}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: "#7A1C24" }}>
                      ₹{row.price}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        component={Link}
                        to="/donation"
                        size="small"
                        variant="outlined"
                        sx={{
                          borderRadius: "999px",
                          borderColor: "#7A1C24",
                          color: "#7A1C24",
                          fontWeight: 600,
                          textTransform: "none",
                          "&:hover": { bgcolor: "#7A1C24", color: "#fff", borderColor: "#7A1C24" },
                        }}
                      >
                        Book
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pooja Details Cards */}
          <Box sx={{ mt: 6 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#7A1C24", textAlign: "center", mb: 3 }}>
              About Our Pooja Services
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 3,
              }}
            >
              {[
                {
                  title: "Archana & Special Archana",
                  desc: "Personalized prayers offered in the devotee's name and nakshatra for health, peace, and prosperity.",
                },
                {
                  title: "Ganesh & New Business Pooja",
                  desc: "Invoke Lord Ganesha's blessings to remove obstacles before starting a new venture or auspicious milestone.",
                },
                {
                  title: "Bhumi & Car Pooja",
                  desc: "Sacred rituals to bless new land, homes, or vehicles for safety and positive energy.",
                },
                {
                  title: "Naming Ceremony (Namakaranam)",
                  desc: "Traditional Vedic naming ceremony performed in the sanctum with priest blessings.",
                },
              ].map((item) => (
                <Paper
                  key={item.title}
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: "16px",
                    bgcolor: "#fff",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                    boxShadow: "0 6px 20px rgba(43, 27, 23, 0.05)",
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                    {item.desc}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
}
