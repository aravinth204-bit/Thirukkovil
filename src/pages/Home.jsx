import React, { useEffect, useState } from 'react';
import Layout from "./../components/Layout/Layout";
import CoverflowGallery from "../components/CoverflowGallery";

import Banner from "../images/banner.jpg";
import "../styles/HomeStyles.css";
import Box from '@mui/material/Box';
import { Link } from "react-router-dom";
import {

  Typography,
  Paper,
} from "@mui/material";
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';


import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import FeaturedPost from "../data/FeaturedPost";
import MainFeaturedPost from "../data/MainFeaturedPost";
import CssBaseline from '@mui/material/CssBaseline';
import image11 from "../images/image11.png";
import image12 from "../images/image12.png";



import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';



import LatestNews from "../data/LatestNews"

import Event from '../data/Event';



import Image5 from "../images/image5.jpg";
import Image10 from "../images/image10.jpg";
import Image4 from "../images/image4.jpg";

import Carousel from "react-material-ui-carousel";

import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';




import { Drawer, List, ListItem, ListItemIcon, ListItemText, Tab, Tabs } from '@mui/material';
import RateReviewTwoToneIcon from '@mui/icons-material/RateReviewTwoTone';
import FeedbackForm from './FeedbackForm';





const images = [
  'https://media.istockphoto.com/id/1432894575/photo/view-of-the-main-entrance-tower-of-jambukeswarar-temple-thiruvanaikaval-which-represent.jpg?s=612x612&w=0&k=20&c=exMeR-_PRybIBTgbZYu4nJR2L0D8KWYbrS2tLFzNq2o=',
  'https://media.istockphoto.com/id/1387287640/photo/the-big-temple-in-tanjavur-tamil-nadu-india.jpg?s=612x612&w=0&k=20&c=WnEke-gNz2mbZUlOK5r322mvFaqu-FBGIPIhCuoxPD8=',
  'https://media.istockphoto.com/id/1392117949/photo/hindu-god-lord-shiva-statue-in-meditation-posture-with-dramatic-sky-at-evening-from-unique.jpg?s=612x612&w=0&k=20&c=sf6eo3yC01YqOblfmqdjgcfMCxmdbGf-l_ZdYCcW0pA=',
  'https://media.istockphoto.com/id/1205455078/photo/beautiful-majestic-nataraja-temple-in-chidambaram-tamil-nadu-india.jpg?s=612x612&w=0&k=20&c=G2SSY-U9yHOy8MbCkQ4TCRtwpjxPJmzjIJm6DmeAVEA=',
  'https://media.istockphoto.com/id/614963888/photo/madurai-temple.jpg?s=612x612&w=0&k=20&c=DsQA3jxKCY-nPESfzGsrd1EZlM5fIs8Xu1WyXQOcfHU=',
  'https://media.istockphoto.com/id/1407795839/photo/the-beautiful-meenakshi-temple-in-madurai-in-india-details.jpg?s=612x612&w=0&k=20&c=sEeGx6tmpT9dsctzLKOnoXhf305cBn2PBCkKhsOhHTM=',
  'https://images.pexels.com/photos/7365978/pexels-photo-7365978.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://media.istockphoto.com/id/1461665801/photo/hasararama-hampi.jpg?s=612x612&w=0&k=20&c=LcBiPPUFEB0FKS0IwV8BZfbk_eICrkXH-9aMj7-eCpo=',
];

const cardData = [
  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Vinayaga",
    image: Image5,
  },
  {
    title: "Murugan",
    description:
      "Murugan is the god of Hindu.He is the son of Parvati and Shiva, the brother of Ganesha and a god whose legends have many versions in Hinduism.",
    link: "/Vinayaga",
    image: Image10,
  },
  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Services",
    image: Image4,
  },
  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Vinayaga",
    image: Image5,
  },
  {
    title: "Murugan",
    description:
      "Murugan is the god of Hindu.He is the son of Parvati and Shiva, the brother of Ganesha and a god whose legends have many versions in Hinduism.",
    link: "/Services",
    image: Image10,
  },
  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Services",
    image: Image4,
  },

  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Vinayaga",
    image: Image5,
  },
  {
    title: "Murugan",
    description:
      "Murugan is the god of Hindu.He is the son of Parvati and Shiva, the brother of Ganesha and a god whose legends have many versions in Hinduism.",
    link: "/Services",
    image: Image10,
  },
  {
    title: "Vinayagar",
    description:
      "Arulmigu Manakula Vinayagar Temple is one of the famous ancient temples in Puducherry that offers holy and divine vibes to the devotees of Lord Ganesha.",
    link: "/Services",
    image: Image4
  },

  // Add more objects here if you want additional cards
];

const FeaturedPosts = [
  {
    title: 'Our Mission',
    date: 'Radha Krishna',
    description:
      'Hindu temples are known by many different names, varying on region and language, including Alayam,Mandir, Mandira, Ambalam, Gudi, Kavu, Koil, Kovil, Déul, Raul, Devasthana, Devalaya, Devayatan, Devakula, Devagiriha, Degul, Deva Mandiraya, and Devalayam.',
    image: image12,
    imageLabel: 'Image Text',
    link: "/Services",
  },
];
const MainFeaturedPosts = [
  {
    title: 'Our Vision',
    date: 'Krishna',
    description:
      'Hindu temples are known by many different names, varying on region and language, including Alayam, Mandir, Mandira, Ambalam, Gudi, Kavu, Koil, Kovil, Déul, Raul, Devasthana, Devalaya, Devayatan, Devakula, Devagiriha, Degul, Deva Mandiraya, and Devalayam.',
    image: image11,
    imageLabel: 'Image Text',
    link: "/Services",
  },
];
const theme = createTheme();

const initialImagesToShow = 4;




const Home = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagesToShow, setImagesToShow] = useState();


  const handleImageClick = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  const handleViewMores = () => {
    setImagesToShow(imagesToShow + 4);
  };

  const handleViewLesss = () => {
    // Decrease the number of visible cards when "View Less" is clicked
    setImagesToShow(imagesToShow - 4); // Decrease by 3, for example
  };


  const customStyle = {
    color: "hsl(26,93%,50%)",
    textAlign: "center",
  };





  const cardStyle = {
    borderRadius: "10px",
    width: "90%",

    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    margin: "10px",
  };

  const imageStyle = {
    width: "70%",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    boxShadow: "5px 1px 10px 1px",
    height: "300px",
    objectFit: "fill",
  };
  const cardsPerSlide = 3;
  const groupedCardData = [];
  for (let i = 0; i < cardData.length; i += cardsPerSlide) {
    groupedCardData.push(cardData.slice(i, i + cardsPerSlide));
  }


  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };



  const [selectedTab, setSelectedTab] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };


  return (
    <Layout>

      <Box
        sx={{
          position: "relative",
          height: { xs: "70vh", md: "85vh" },
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero-poster.png"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(20, 5, 5, 0.78))",
            zIndex: 1,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 2, textAlign: "center", color: "#fff", px: 2, maxWidth: "800px" }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2.2rem", md: "3.5rem" },
              mb: 2,
              textShadow: "0 2px 12px rgba(0,0,0,0.4)",
            }}
          >
            Thirukkovil
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 4,
              opacity: 0.92,
              fontWeight: 400,
              fontSize: { xs: "1rem", md: "1.25rem" },
            }}
          >
            Amazing bridge between the divine and mankind
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              component={Link}
              to="/pooja"
              variant="contained"
              size="large"
              sx={{
                bgcolor: "#D4AF37",
                color: "#1a0a0a",
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: "999px",
                "&:hover": { bgcolor: "#c49b27" },
              }}
            >
              Book Pooja
            </Button>
            <Button
              component={Link}
              to="/donation"
              variant="outlined"
              size="large"
              sx={{
                color: "#fff",
                borderColor: "rgba(255,255,255,0.8)",
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: "999px",
                "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.12)" },
              }}
            >
              Donate Now
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Floating Glassmorphism Quick-Info Bar */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3, mt: { xs: -3, md: -5 }, mb: 4 }}>
        <Paper
          elevation={0}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2,
            p: { xs: 2.5, md: 3 },
            borderRadius: "16px",
            bgcolor: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            boxShadow: "0 12px 32px rgba(122, 28, 36, 0.12)",
          }}
        >
          <Box sx={{ textAlign: { xs: "left", md: "center" }, borderRight: { md: "1px solid rgba(122,28,36,0.12)" }, pr: { md: 2 } }}>
            <Typography variant="overline" sx={{ color: "#7A1C24", fontWeight: 700, letterSpacing: 1.2 }}>
              Darshan Timings
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#2B1B17" }}>
              6:00 AM – 12:30 PM &amp; 4:30 PM – 8:30 PM
            </Typography>
          </Box>
          <Box sx={{ textAlign: { xs: "left", md: "center" }, borderRight: { md: "1px solid rgba(122,28,36,0.12)" }, pr: { md: 2 } }}>
            <Typography variant="overline" sx={{ color: "#7A1C24", fontWeight: 700, letterSpacing: 1.2 }}>
              Today&apos;s Special
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#2B1B17" }}>
              Morning Abhishekam &amp; Deeparadhana
            </Typography>
          </Box>
          <Box sx={{ textAlign: { xs: "left", md: "center" } }}>
            <Typography variant="overline" sx={{ color: "#7A1C24", fontWeight: 700, letterSpacing: 1.2 }}>
              Temple Location
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#2B1B17" }}>
              Tamil Nadu, India
            </Typography>
          </Box>
        </Paper>
      </Container>

      <br />


      <Container maxWidth="lg" sx={{ my: 4 }}>
        <Carousel
          animation="slide"
          interval={5000}
          duration={800}
          swipe
          navButtonsAlwaysVisible
          navButtonsProps={{
            style: {
              backgroundColor: "rgba(122, 28, 36, 0.85)",
              color: "#fff",
              borderRadius: "50%",
              boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
            },
          }}
          indicatorIconButtonProps={{
            style: { color: "rgba(122, 28, 36, 0.25)", padding: "6px" },
          }}
          activeIndicatorIconButtonProps={{
            style: { color: "#7A1C24" },
          }}
        >
          {groupedCardData.map((cardSet, index) => (
            <Grid container justifyContent="center" spacing={3} key={index} sx={{ py: 2, px: { xs: 5, md: 8 } }}>
              {cardSet.map((data, dataIndex) => (
                <Grid item xs={12} sm={6} md={4} key={dataIndex}>
                  <Paper
                    elevation={0}
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "16px",
                      overflow: "hidden",
                      bgcolor: "#fff",
                      border: "1px solid rgba(212, 175, 55, 0.28)",
                      boxShadow: "0 6px 20px rgba(43, 27, 23, 0.06)",
                      transition: "transform 0.35s ease, box-shadow 0.35s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 16px 36px rgba(122, 28, 36, 0.14)",
                      },
                    }}
                  >
                    <Box sx={{ overflow: "hidden", height: 220, width: "100%", bgcolor: "#FAF7F2" }}>
                      <Box
                        component="img"
                        src={data.image}
                        alt={data.title}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center top",
                          display: "block",
                        }}
                      />
                    </Box>
                    <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: "#7A1C24", mb: 1 }}>
                        {data.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", mb: 2, flexGrow: 1, lineHeight: 1.6 }}>
                        {data.description}
                      </Typography>
                      <Link
                        to={data.link}
                        style={{
                          color: "#7A1C24",
                          fontWeight: 600,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          fontSize: "0.9rem",
                        }}
                      >
                        Learn More &rarr;
                      </Link>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          ))}
        </Carousel>
      </Container>

      <br />

      <Box sx={{ display: 'flex', justifyContent: 'center', overflowX: 'hidden', py: 2 }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Container maxWidth="md">
            <main>
              <Grid container spacing={3}>
                {FeaturedPosts.map((post, index) => (
                  <Grid item xs={12} key={post.title}>
                    <FeaturedPost post={post} index={index} />
                  </Grid>
                ))}
              </Grid>
            </main>
          </Container>
        </ThemeProvider>
      </Box>
      <br />

      <br />
      <div>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Container maxWidth="md">
            <main>
              <Grid container spacing={2}>
                {MainFeaturedPosts.map((post) => (
                  <Grid item xs={12} key={post.title}>
                    <MainFeaturedPost post={post} />
                  </Grid>
                ))}
              </Grid>
            </main>
          </Container>
        </ThemeProvider>
      </div>

      <br />


      <div>
        <CoverflowGallery images={images} onImageClick={handleImageClick} />

        <Container maxWidth="lg" style={{ textAlign: 'center' }}>

          <Dialog open={open} onClose={handleClose}>
            <DialogContent>
              {selectedImage && (
                <img src={selectedImage} alt="Selected" style={{ width: '100%' }} />
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} color="primary">
                Close
              </Button>
            </DialogActions>
          </Dialog>
        </Container>
      </div>

      <br />

      <div>
        <Event />
      </div>


      <br />

      <div>

        <LatestNews />
      </div>

      <br />


      <div>
        {isVisible && (
          <Button
            onClick={scrollToTop}
            aria-label="Back to top"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              minWidth: 46,
              width: 46,
              height: 46,
              borderRadius: '50%',
              bgcolor: '#7A1C24',
              color: '#D4AF37',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              boxShadow: '0 8px 24px rgba(122, 28, 36, 0.3)',
              zIndex: 1000,
              transition: 'all 0.3s ease',
              '&:hover': {
                bgcolor: '#5e141b',
                transform: 'translateY(-3px)',
                boxShadow: '0 12px 28px rgba(122, 28, 36, 0.4)',
              },
            }}
          >
            <KeyboardArrowUpIcon />
          </Button>
        )}
      </div>



      <div>

        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={handleDrawerClose}
        >
          <List>
            <ListItem button onClick={() => setSelectedTab(0)}>
              <ListItemIcon>
                <RateReviewTwoToneIcon />
              </ListItemIcon>
              <ListItemText primary="Feedback" />
            </ListItem>
          </List>
          {selectedTab === 0 && <FeedbackForm />} {/* Render FeedbackForm inside the Drawer */}
        </Drawer>
        <Tabs orientation="vertical" variant="scrollable" value={selectedTab} onChange={handleTabChange}>
        </Tabs>
        <Button
          onClick={handleDrawerOpen}
          startIcon={<RateReviewTwoToneIcon />}
          sx={{
            position: 'fixed',
            bottom: 24,
            left: 24,
            borderRadius: '999px',
            px: 2.5,
            py: 1,
            bgcolor: '#7A1C24',
            color: '#fff',
            fontWeight: 600,
            textTransform: 'none',
            border: '1px solid rgba(212, 175, 55, 0.5)',
            boxShadow: '0 8px 24px rgba(122, 28, 36, 0.3)',
            zIndex: 1000,
            transition: 'all 0.3s ease',
            '&:hover': {
              bgcolor: '#5e141b',
              transform: 'translateY(-3px)',
              boxShadow: '0 12px 28px rgba(122, 28, 36, 0.4)',
            },
          }}
        >
          Feedback
        </Button>
        {/* Add your content based on the selected tab */}

      </div>


    </Layout>
  );
};

export default Home;