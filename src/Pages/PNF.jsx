import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { Link } from "react-router-dom";

const PNF = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "background.default",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 4,
          maxWidth: 500,
          backgroundColor: "background.paper",
        }}
      >
        {/* Big 404 text */}
        <Typography
          variant="h1"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "80px", md: "120px" },
            color: "primary.main",
            animation: "bounce 2s infinite",
          }}
        >
          404
        </Typography>

        {/* Message */}
        <Typography
          variant="h5"
          sx={{ mt: 2, color: "text.secondary" }}
        >
          Page Not Found
        </Typography>

        <Typography
          sx={{
            mt: 1,
            mb: 4,
            color: "text.secondary",
            fontSize: "16px",
          }}
        >
          Oops! The page you’re looking for doesn’t seem to exist.
        </Typography>

        {/* Button */}
        <Button
          variant="contained"
          component={Link}
          to="/"
          sx={{
            px: 4,
            py: 1.4,
            borderRadius: 3,
            fontSize: "16px",
            textTransform: "none",
          }}
        >
          Go Back Home
        </Button>

        {/* Animation */}
        <style>{`
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }
        `}</style>
      </Paper>
    </Box>
  );
};

export default PNF;
