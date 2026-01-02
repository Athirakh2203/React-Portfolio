import React, { useState } from "react";
import { Box, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => {
      navigate("/home");
    }, 1500);
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        backgroundImage: "url('https://media.giphy.com/media/TxVVB6PfWMjE4/giphy.gif')", // 🔥 Add your GIF here
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        color: "white",
      }}
    >
      {/* --- Heading + Image + Quote in Glass Box --- */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          position: "absolute",
          top: "18%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginTop:"160px"
        }}
      >
        <Paper
          elevation={6}
          sx={{
            padding: "30px",
            background: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(12px)",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.3)",
            textAlign: "center",
            width: "70%",
            maxWidth: "750px",
          }}
        >
          {/* Your Image inside the box */}
          <img
            src="https://img.freepik.com/premium-photo/female-developer-background_665280-9660.jpg?w=2000" // 🔥 Replace this with your image
            alt="profile"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid white",
              marginBottom: "15px",
            }}
          />

          <Typography variant="h3" sx={{ fontWeight: "bold", color: "#fff" }}>
            Hai, Welcome to My Portfolio ✨
          </Typography>

         
        </Paper>
      </motion.div>

      {/* --- Left Door --- */}
      <motion.div
        onClick={handleOpen}
        animate={open ? { x: "-110%" } : { x: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: "100%",
          width: "50%",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(4px)",
          borderRight: "2px solid rgba(255,255,255,0.3)",
          cursor: "pointer",
        }}
      />

      {/* --- Right Door --- */}
      <motion.div
        onClick={handleOpen}
        animate={open ? { x: "110%" } : { x: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          height: "100%",
          width: "50%",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(4px)",
          borderLeft: "2px solid rgba(255,255,255,0.3)",
          cursor: "pointer",
        }}
      />
    </Box>
  );
}

export default LandingPage;
