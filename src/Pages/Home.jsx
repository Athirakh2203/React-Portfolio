// src/Pages/Home.jsx
import React from "react";
import { Box, Typography, Button, Avatar, Stack, IconButton,Card ,CardContent,CardActions} from "@mui/material";
import { LinkedIn, GitHub, Twitter, YouTube } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useTheme } from "@mui/material/styles";

import ThemeToggle from "../Components/ThemeToggle";
import homeData from "../Components/HomeData";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CodeIcon from "@mui/icons-material/Code";
import myImage from "../assets/images/image.jpg";


import { Link } from "react-router-dom";

const Home = ({ mode, setMode }) => {
  const theme = useTheme();

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          bgcolor: theme.palette.background.default,
          color: theme.palette.text.primary,
        }}
      >
        {/* LEFT PURPLE SECTION */}
        <Box
          sx={{
            width: "35%",
            bgcolor: "#5f2747ff",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            pt: 5,
            position: "relative",
          }}
        >
          {/* 🔥 Custom Sun/Moon Toggle */}
<Box
  sx={{
    position: "absolute",
    top: 20,
    left: 20,
    marginTop: 80,
    marginLeft: 30,
    transform: "scale(1.5)", // increase size by 1.5x
    transformOrigin: "top left",
    
    
  }}
>
  <ThemeToggle mode={mode} setMode={setMode} />
</Box>

         

          {/* Big Circular Image */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1 }}
            style={{
              position: "absolute",
              right: "-180px",
              zIndex: 3,
              marginTop:150
            }}
          >
            <Avatar
              src={myImage}
              alt={homeData.name}
              sx={{
                width: 380,
                height: 380,
                borderRadius: "50%",
                border:15,
                borderColor:"rgba(63, 15, 39, 0.97)",
                boxShadow: "0px 10px 40px rgba(0,0,0,0.4)",
              }}
            />
          </motion.div>

          {/* Social Icons */}
          <Box
            sx={{
              position: "absolute",
              bottom: 40,
              display: "flex",
              gap: 3,
              width: "80%",
            }}
          >
            <IconButton href={homeData.socialLinks.linkedin} sx={{ color: "white" }}>
              <LinkedIn sx={{ fontSize: 40 }} />
            </IconButton>

            <IconButton href={homeData.socialLinks.github} sx={{ color: "white" }}>
              <GitHub sx={{ fontSize: 40 }} />
            </IconButton>

            <IconButton href={homeData.socialLinks.twitter} sx={{ color: "white" }}>
              <Twitter sx={{ fontSize: 40 }} />
            </IconButton>

            <IconButton href={homeData.socialLinks.youtube} sx={{ color: "white" }}>
              <YouTube sx={{ fontSize: 40 }} />
            </IconButton>
          </Box>
        </Box>

        {/* ================= RIGHT CONTENT SECTION ================= */}
        <Box
          sx={{
            width: "65%",
            bgcolor: theme.palette.background.default,
            color: theme.palette.text.primary,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            p: 10,
            pl: 18,
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 2, ml: 40, fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:36, }}>
              {homeData.name}
            </Typography>

            <Typography variant="h6" sx={{ color: "text.secondary", ml: 40 ,
   fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:26,
}}>
              {homeData.role}
            </Typography>

            <br />

            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: "430px",
                mb: 4,
                ml: 40,
                 fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
              fontSize:16,
              }}
            >
              {homeData.bio}
            </Typography>

            {/* Buttons */}
            <Stack direction="row" spacing={3} sx={{ ml: 40 }}>
              <Button
  variant="outlined"
  component="a"
  href={homeData.cvLink}
  download="Athira_Resume.pdf"
  sx={{
    borderColor: "#863c79ff",
    backgroundColor: "#615d61ff",
    color: "#3a132dff",
    borderRadius: "30px",
    px: 4,
    py: 1.5,
    fontWeight: "bold",
  }}
>
  Download CV
</Button>

<Link to="/contact">
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#52113cff",
                  borderRadius: "30px",
                  px: 4,
                  py: 1.5,
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#733d5aff" },
                }}
                href="#contact"
              >
                Contact
              </Button>
              </Link>
            </Stack>
          </motion.div>
        </Box>
      </Box>


      {/* ================= Who I Am Section ================= */}
      <Box
      id="about"
        sx={{
          width: "100%",
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          py: 10,
          px: { md: 10, xs: 4 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          mt: 5,
        }}
      >
        {/* LEFT TEXT SIDE */}
        <Box sx={{ width: { md: "55%", xs: "100%" } }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              color: "#7b3351ff",
              mb: 3,
               fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
              fontSize:46,
            }}
          >
            Who I am
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: "1.1rem",
              color: "text.secondary",
              lineHeight: 1.8,
              maxWidth: "90%",
              mb: 2,
               fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:20,
            }}
          >
            My name's ATHIRA K H.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: "1.1rem",
              color: "text.secondary",
              lineHeight: 1.8,
              maxWidth: "90%",
               fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:18,
            }}
          >
            I'm a passionate Full Stack Developer and creative thinker who loves turning ideas into engaging digital experiences. With a keen eye for design and a strong foundation in coding, I enjoy building websites and applications that are not only functional but also visually appealing. Every project I work on is an opportunity to explore new technologies and push the boundaries of creativity.

Beyond coding, I am an explorer of trends, constantly learning and experimenting to enhance my skills. I believe in the power of technology to connect people and make life easier, and I strive to create solutions that are intuitive, interactive, and impactful. When I’m not immersed in projects, I enjoy discovering innovative design inspirations and finding unique ways to express my creativity.
          </Typography>
        </Box>

        {/* RIGHT IMAGE SIDE */}
        <Box
          component="img"
          src="https://static.vecteezy.com/system/resources/thumbnails/025/793/343/small_2x/capturing-the-essence-of-a-multicultural-qa-engineer-meticulously-engaged-in-uncovering-and-resolving-bugs-in-software-code-preparing-for-a-flawless-launch-with-determination-ai-generative-free-photo.jpg"
          alt="who-i-am"
          sx={{
            width: { md: "35%", xs: "80%" },
            mt: { xs: 5, md: 0 },
          }}
        />
      </Box>
      {/* ================= SKILLS SECTION ================= */}
<Box
  sx={{
    width: "100%",
    textAlign: "center",
    mt: 10,
    py: 8,
     bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
    
  }}
>
  <Typography
    variant="h3"
    sx={{
      fontWeight: "bold",
      color: "#91355bff",
      mb: 6,
      textAlign: "center",
       fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:46,
    }}
  >
    SKILLS
  </Typography>

  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 5,
    }}
  >
    {/* Skill Card */}
    {[
      { name: "HTML", img: "https://www.pngfind.com/pngs/m/683-6834213_transparent-html-logo-png-png-download.png" },
      { name: "CSS", img: "https://w7.pngwing.com/pngs/4/808/png-transparent-css3-css3-logo-logo-language-programming-language-css-3d-icon.png" },
      { name: "JavaScript", img: "https://www.clipartmax.com/png/middle/147-1474351_javascript-icon.png" },
      { name: "REACT", img: "https://th.bing.com/th/id/OIP.ToqnlC7S9YcqCrTb6hyZPwHaFX?w=224&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" },
      { name: "Express JS", img: "https://tse1.mm.bing.net/th/id/OIP.ldwiWGTxZ2lbSpaLwqStVQHaIn?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "ANGULAR", img: "https://th.bing.com/th/id/OIP.pKpxfBySp3yZ6RJZRKYDcQHaFj?w=233&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" },
      { name: "Node JS", img: "https://th.bing.com/th/id/OIP.KCIv59_ZSAEcvQxWnRiU5wHaEN?w=254&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" },
    ].map((skill, index) => (
      <Box
        key={index}
        component={motion.div}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
        sx={{
          width: "180px",
          height: "180px",
          bgcolor: "#1a1a1a",
          borderRadius: "15px",
          boxShadow: "0 0 30px rgba(252, 59, 139, 0.4)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <img
          src={skill.img}
          alt={skill.name}
          style={{ width: "70px", height: "70px" }}
        />
        <Typography
          sx={{
            mt: 2,
            color: "white",
            fontWeight: "600",
            fontSize: "1.2rem",
          }}
        >
          {skill.name}
        </Typography>
      </Box>
    ))}
  </Box>
</Box>
<Box
  sx={{
    width: "100%",
    textAlign: "center",
    mt: 12,
    py: 8,
   bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
  }}
>
  <Typography
    variant="h3"
    sx={{
      fontWeight: "bold",
      color: "#7d2f54ff",
      mb: 6,
      textAlign: "center",
       fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:46,
    }}
  >
    PROJECTS
  </Typography>

  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 5,
      px: 3,
    }}
  >
    {[
      {
        title: "Coffee Website", 
        image:
          "https://tse1.mm.bing.net/th/id/OIP.0fgOxuYlil76jceimr0zEgHaHO?pid=ImgDet&w=185&h=180&c=7&dpr=1.4&o=7&rm=3",
        live: "#",
        github: "#",
      },

      {
        title: "Photographic Portfolio",
       image:
          "https://colormelon.com/wp-content/uploads/2017/08/18-lyg-sapne-photographer-portfolio.jpg",
        live: "#",
        github: "#",
      },

      {
        title: "Yoga Booking Website",
        image:
          "https://th.bing.com/th/id/OIP.bgJ96iC8Po3_xwK3tsqYIgHaE8?w=280&h=187&c=7&r=0&o=7&dpr=1.4&pid=1.7",
        live: "#",
        github: "#",
      },

      {
        title: "Pet Shop",
       image:
          "https://th.bing.com/th/id/OIP.YbRzHkpEyLlSOKck_BlNIgHaG5?w=205&h=191&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", // your image was too large (base64)
        live: "#",
        github: "#",
      },
    ].map((project, index) => (
      <Card
        key={index}
        sx={{
          width: 320,
          height:440,
          bgcolor: "#6b274aff",
          color: "#fff",
         
          boxShadow: "0 0 15px rgba(255,255,255,0.1)",
          transition: "0.3s",
          fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:26,
          "&:hover": { transform: "scale(1.05)", boxShadow: "0 0 25px #7d2f54" },
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: 280,
            height: 250,
            objectFit: "cover",
            border:3,
            marginTop:15
          
          }}
        />

        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1,fontFamily: "Rye, serif",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize:22, }}>
            {project.title}
          </Typography>
          <Typography sx={{ whiteSpace: "pre-line", fontSize: 14, opacity: 0.8 }}>
            {project.desc}
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: "center", mt: 1 }}>
  <IconButton
    onClick={() => window.open(project.live, "_blank")}
    sx={{
      color: "#fff",
      backgroundColor: "#00000033",
      border: "2px solid white",
      "&:hover": { backgroundColor: "#00000066" },
    }}
  >
    <PlayArrowIcon />
  </IconButton>

  <IconButton
    onClick={() => window.open(project.github, "_blank")}
    sx={{
      color: "#fff",
      backgroundColor: "#00000033",
      border: "2px solid white",
      ml: 2,
      "&:hover": { backgroundColor: "#00000066" },
    }}
  >
    <CodeIcon />
  </IconButton>
</CardActions>
      </Card>
    ))}
 </Box>

  {/* VIEW ALL BUTTON */}
  <Box sx={{ mt: 8 }}>
   
   <Button
  component={Link}
  to="/projects"
  sx={{
    backgroundColor: "#79315bff",
    color: "white",
    px: 4,
    py: 1.5,
    borderRadius: "40px",
    fontWeight: "bold",
    fontSize: "1.1rem",
    display: "flex",
    alignItems: "center",
    marginLeft: 180,
    width:180,
    gap: 1,
    textDecoration: "none",       // ✅ underline removed
    "&:hover": { backgroundColor: "#c17da5ff" },
    "&:hover *": { textDecoration: "none" }, // extra safety
  }}
>
  View All →
</Button>

   
  </Box>
</Box>

    </>
  );
};

export default Home;
