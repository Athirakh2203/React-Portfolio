import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { Instagram, Facebook, LinkedIn, GitHub } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        width: "100%",
        mt: 10,
        py: 4,
        textAlign: "center",
        background: "rgba(104, 29, 60, 0.64)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(255,255,255,0.3)",
      }}
    >
      {/* LOGO */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          letterSpacing: "2px",
          mb: 1,
        }}
      >
        <span style={{ color: "#944166ff" }}>PORTFOLIO</span>
      </Typography>

      {/* TAGLINE */}
      <Typography sx={{ opacity: 0.8, mb: 2 }}>
        Crafting Stories Through Design & Innovation ✨
      </Typography>

      {/* SOCIAL ICONS */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2 }}>
        <IconButton sx={{ color: "#fff", "&:hover": { color: "#ffcc00" } }}>
          <Instagram />
        </IconButton>
        <IconButton sx={{ color: "#fff", "&:hover": { color: "#ffcc00" } }}>
          <Facebook />
        </IconButton>
        <IconButton sx={{ color: "#fff", "&:hover": { color: "#ffcc00" } }}>
          <LinkedIn />
        </IconButton>
        <IconButton sx={{ color: "#fff", "&:hover": { color: "#ffcc00" } }}>
          <GitHub />
        </IconButton>
      </Box>

      {/* COPYRIGHT */}
      <Typography sx={{ opacity: 0.7, fontSize: "14px" }}>
        © {new Date().getFullYear()}  Portfolio | Designed by ❤️ Athira
      </Typography>
    </Box>
  );
}

export default Footer;
