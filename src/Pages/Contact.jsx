// ContactForm.jsx
import React, { useState } from "react";
import { Box, TextField, Button, Typography, Card, CardContent } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import ThemeToggle from "../Components/ThemeToggle";

const Contact =  ({ mode, setMode }) => {
    const theme = useTheme();

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Store in local storage
    const oldData = JSON.parse(localStorage.getItem("contactData")) || [];
    oldData.push(formData);
    localStorage.setItem("contactData", JSON.stringify(oldData));

    alert("Submitted Successfully!");

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
         bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        padding: 2,
      }}
    >
      <Card sx={{ width: 800, boxShadow: 5, borderRadius: 4 }}>
        <CardContent>
          <Typography variant="h3" sx={{ fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:46,}} fontWeight={600} textAlign="center" gutterBottom>
            Contact Me
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
              required
            />

           <Box
  component="button"
  type="submit"
  sx={{
    mt: 2,
    width: "100%",
    py: 1.5,
    border: "2px solid #C8B88A",
    borderRadius: "10px",
    background: "transparent",
    color: "#330d1bff",
    fontSize: "18px",
    letterSpacing: "1px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 1,
     fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:26,
    "&:hover": {
      background: "rgba(200, 184, 138, 0.15)",
    },
  }}
>
  CONTACT ME ➤
</Box>

          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Contact;