// src/App.jsx
import { useState } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import Home from "./Pages/Home";
import "./App.css";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import PNF from "./Pages/PNF";


import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

function App() {
  const [mode, setMode] = useState("dark");

  const theme = createTheme({
    palette: {
      mode,
      primary: { main: "#894565ff" },
      background: {
        default: mode === "dark" ? "#111" : "#eecfe0",
        paper: mode === "dark" ? "#1e1e1e" : "#f3d8e7",
      },
      text: {
        primary: mode === "dark" ? "#fff" : "#111",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Header />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/home"
          element={<Home mode={mode} setMode={setMode} />}
          
        />
         <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<PNF />} />
      </Routes>

      <Footer />
    </ThemeProvider>
  );
}

export default App;
