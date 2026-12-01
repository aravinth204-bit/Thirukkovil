import React, { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
  MenuList,
  MenuItem,
  Paper,
  Grow,
  Popper,
  ClickAwayListener,
  Popover,
} from "@mui/material";
import TempleHinduTwoToneIcon from '@mui/icons-material/TempleHinduTwoTone';


import MenuIcon from "@mui/icons-material/Menu";
import { NavLink } from "react-router-dom";
import "../../styles/HeaderStyles.css";
import "../../login/Appp.jsx";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesMenuAnchorRef = React.useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  // hndle menu click
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Handle "Services" click to toggle the services menu
  const handleServicesClick = () => {
    setServicesMenuOpen((prevOpen) => !prevOpen);
  };

  // Handle menu close
  const handleClose = () => {
    setServicesMenuOpen(false);
  };

  //menu drawer
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography
        color={"White"}
        variant="h6"
        component="div"
        sx={{ flexGrow: 1, my: 2 }}
      >
        <TempleHinduTwoToneIcon style={{ fontSize: '2.5rem' }} />
      </Typography>
      <Divider />
      <ul className="mobile-navigation">
        <li>
          <NavLink activeClassName="active" to={"/"}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to={"/services"}>Services</NavLink>
        </li>

        <li>
          <NavLink to={"/about"}>About</NavLink>
        </li>
        <li>
          <NavLink to={"/contact"}>Contact</NavLink>
        </li>
        <li>
          <NavLink to={"/appp"}>Login</NavLink>
        </li>
      </ul>
    </Box>

  );

  return (
    <>
      <Box>
        <AppBar
          component={"nav"}
          position="fixed"
          elevation={0}
          sx={{
            bgcolor: scrolled ? "rgba(122, 28, 36, 0.92)" : "rgba(0, 0, 0, 0.22)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderBottom: scrolled
              ? "1px solid rgba(212, 175, 55, 0.35)"
              : "1px solid rgba(255, 255, 255, 0.12)",
            transition: "all 0.35s ease",
          }}
        >
          <Toolbar sx={{ maxWidth: "1200px", width: "100%", mx: "auto", py: 0.5 }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              sx={{
                mr: 2,
                display: { md: "none" },
                color: "#fff",
              }}
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
            <Box
              component={NavLink}
              to="/"
              sx={{
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                textDecoration: "none",
              }}
            >
              <TempleHinduTwoToneIcon sx={{ fontSize: 32, color: "#D4AF37" }} />
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: 0.5,
                }}
              >
                Thirukkovil
              </Typography>
            </Box>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 3 }}>
              {[
                { label: "Home", to: "/" },
                { label: "Pooja", to: "/pooja" },
                { label: "Events", to: "/event1" },
                { label: "About", to: "/about" },
                { label: "Contact", to: "/contact" },
                { label: "Login", to: "/appp" },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  style={({ isActive }) => ({
                    color: isActive ? "#D4AF37" : "rgba(255,255,255,0.92)",
                    textDecoration: "none",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: "0.95rem",
                    transition: "color 0.2s ease",
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/donation"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? "#fff" : "#D4AF37",
                  color: "#1a0a0a",
                  padding: "7px 20px",
                  borderRadius: "999px",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)",
                })}
              >
                Donate
              </NavLink>
            </Box>
          </Toolbar>
        </AppBar>

        <Box component="nav">
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: "240px",
              },
            }}
          >
            {drawer}
          </Drawer>
        </Box>
      </Box>

    </>
  );
};

export default Header;