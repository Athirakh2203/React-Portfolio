import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(59, 14, 39, 0.9)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.3)",
          
        }}
      >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
         {/* LOGO */} <Typography variant="h5"
          sx={{ fontWeight: "bold", cursor: "pointer", letterSpacing: "2px", fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:26, }} 
          > 
          ATHIRA<span style={{ color: "#235759ff" , fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:26,}}>PORTFOLIO</span> 
          </Typography>

          {/* DESKTOP MENU */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {navItems.map((item) => (
              <Button
                key={item.name}
                component={Link}
                to={item.path}
                sx={{
                  color: "#fff",
                  fontSize: "16px",
                  textTransform: "none",
                  position: "relative",
                   fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:16,
                  "&:hover": {
                    color: "#397284ff",
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    width: "0%",
                    height: "2px",
                    left: 0,
                    bottom: 0,
                    bgcolor: "#87c0c0ff",
                    transition: "0.3s",
                  },
                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>

          {/* MOBILE MENU ICON */}
          <IconButton
            edge="end"
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#fbf8f8ff",
            }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }}>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton component={Link} to={item.path} onClick={() => setOpen(false)}>
                  <ListItemText
                    primary={item.name}
                    sx={{ textAlign: "center", fontWeight: "bold" }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;
