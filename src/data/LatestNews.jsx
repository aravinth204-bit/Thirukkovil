import React, { useState, useEffect } from 'react';
import { Container, Grid, Paper, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

const LatestVideo = () => {
  const [videoLinks, setVideoLinks] = useState([]);

  useEffect(() => {
    const dummyVideoData = [
      {
        title: 'Lakshmi Pooja',
        link: 'https://www.youtube.com/embed/QqqSKzFiKko?si=E9PQsyUuQ7BrcxQM',
      },
      {
        title: 'Vinayagar Pooja',
        link: 'https://www.youtube.com/embed/Pgybp_EMsxk?si=1DTOal6SyJh0IJSv',
      },
    ];

    setVideoLinks(dummyVideoData);
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="overline" sx={{ color: '#B8860B', fontWeight: 700, letterSpacing: 1.5 }}>
          Temple Media
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#7A1C24' }}>
          Sacred Videos
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center">
        {videoLinks.map((video, index) => (
          <Grid item xs={12} md={6} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Paper
                elevation={0}
                sx={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  bgcolor: '#fff',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 8px 24px rgba(43, 27, 23, 0.06)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 16px 36px rgba(122, 28, 36, 0.14)',
                  },
                }}
              >
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', bgcolor: '#000' }}>
                  <iframe
                    title={video.title || `YouTube Video ${index + 1}`}
                    src={video.link}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      border: 0,
                    }}
                  />
                </Box>
                <Box sx={{ p: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#7A1C24' }}>
                    {video.title}
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default LatestVideo;
