import * as React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";
import { Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#2B1B17",
        color: "#FAF7F2",
        pt: 6,
        pb: 3,
        borderTop: "2px solid rgba(212, 175, 55, 0.45)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ color: "#D4AF37", fontWeight: 700, mb: 1.5 }}>
              Thirukkovil
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(250, 247, 242, 0.8)", lineHeight: 1.7 }}>
              A sacred space dedicated to devotion, heritage, daily poojas, and community service.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" sx={{ color: "#D4AF37", fontWeight: 700, mb: 1.5 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
              {[
                { label: "Home", to: "/" },
                { label: "Pooja Services", to: "/pooja" },
                { label: "Donations", to: "/donation" },
                { label: "Contact Us", to: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  underline="hover"
                  sx={{
                    color: "rgba(250, 247, 242, 0.85)",
                    fontSize: "0.9rem",
                    "&:hover": { color: "#D4AF37" },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" sx={{ color: "#D4AF37", fontWeight: 700, mb: 1.5 }}>
              Contact &amp; Follow
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(250, 247, 242, 0.85)", mb: 0.5 }}>
              Email: kuladeivam@gmail.com
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(250, 247, 242, 0.85)", mb: 2 }}>
              Phone: +91 98765 43210
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                component="a"
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                sx={{
                  color: "#FAF7F2",
                  border: "1px solid rgba(212, 175, 55, 0.4)",
                  "&:hover": { bgcolor: "#D4AF37", color: "#2B1B17" },
                }}
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                sx={{
                  color: "#FAF7F2",
                  border: "1px solid rgba(212, 175, 55, 0.4)",
                  "&:hover": { bgcolor: "#D4AF37", color: "#2B1B17" },
                }}
              >
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                sx={{
                  color: "#FAF7F2",
                  border: "1px solid rgba(212, 175, 55, 0.4)",
                  "&:hover": { bgcolor: "#D4AF37", color: "#2B1B17" },
                }}
              >
                <Twitter fontSize="small" />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "rgba(212, 175, 55, 0.2)" }} />

        <Typography variant="body2" align="center" sx={{ color: "rgba(250, 247, 242, 0.7)" }}>
          &copy; {new Date().getFullYear()} Thirukkovil. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
