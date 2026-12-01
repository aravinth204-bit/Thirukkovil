import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Grid,
  Typography,
  Container,
  Box,
} from '@mui/material';
import { Link } from "react-router-dom";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Pagination from '@mui/material/Pagination';
import { motion } from 'framer-motion';

const eventsPerPage = 3;

const upcomingEvents = [
  {
    title: 'Temple Festival',
    date: 'October 15, 2023',
    time: '6:00 AM – 8:00 AM',
    location: 'Temple Ground',
    imageUrl: 'https://media.istockphoto.com/id/181146020/photo/ancient-stone-chariot-temple-kallina-ratha-hampi-india.jpg?s=612x612&w=0&k=20&c=wR-Qts5_ukOrPofvEGTzdChCN2VpejOIbfkk6DpJ7z0=',
    Link: '/Event1',
  },
  {
    title: 'Maha Abhishekam',
    date: 'October 22, 2023',
    location: 'Main Hall',
    time: '6:00 AM – 8:00 AM',
    imageUrl: 'https://media.istockphoto.com/id/468012514/photo/kanchipuram-india-1300-year-old-kailasanathar-temple-circumambulatory-passage.jpg?s=612x612&w=0&k=20&c=e7cQoZ3yiYvGyHv_4ZsCbf7bntjiQxBJsz-N2FiLOek=',
    Link: '/Services',
  },
  {
    title: 'Deeparadhana & Bhajan',
    date: 'November 5, 2023',
    location: 'Sanctum Courtyard',
    time: '6:00 PM – 8:00 PM',
    imageUrl: 'https://media.istockphoto.com/id/508628776/photo/sunset-over-kandariya-mahadeva-temple.jpg?s=612x612&w=0&k=20&c=YOpVZmLiY4ccl_aoWRJhfqLpNEDgjyOGuTAKbobCO-U=',
    Link: '/Services',
  },
  {
    title: 'Karthigai Deepam',
    date: 'November 26, 2023',
    location: 'Main Gopuram',
    time: '5:30 PM – 9:00 PM',
    imageUrl: 'https://media.istockphoto.com/id/1304671291/photo/varanasi.jpg?s=612x612&w=0&k=20&c=UpaQjGxt7byqAFoghVGASsvx0EsmvXjR9bo5tDLOc1M=',
    Link: '/Services',
  },
  {
    title: 'Annual Chariot Festival',
    date: 'December 12, 2023',
    location: 'Temple Street',
    time: '7:00 AM – 12:00 PM',
    imageUrl: 'https://media.istockphoto.com/id/614963888/photo/madurai-temple.jpg?s=612x612&w=0&k=20&c=DsQA3jxKCY-nPESfzGsrd1EZlM5fIs8Xu1WyXQOcfHU=',
    Link: '/Services',
  },
];

function parseDateBadge(dateStr) {
  const parts = dateStr.replace(',', '').split(' ');
  const month = (parts[0] || 'OCT').slice(0, 3).toUpperCase();
  const day = parts[1] || '01';
  return { month, day };
}

export default function Event() {
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(upcomingEvents.length / eventsPerPage);
  const displayedEvents = upcomingEvents.slice(
    (page - 1) * eventsPerPage,
    page * eventsPerPage
  );

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="overline" sx={{ color: '#B8860B', fontWeight: 700, letterSpacing: 1.5 }}>
          Temple Calendar
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#7A1C24' }}>
          Upcoming Events
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center">
        {displayedEvents.map((event, idx) => {
          const { month, day } = parseDateBadge(event.date);
          return (
            <Grid item xs={12} sm={6} md={4} key={`${event.title}-${idx}`}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: '100%' }}
              >
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    bgcolor: '#fff',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    boxShadow: '0 8px 24px rgba(43, 27, 23, 0.06)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 16px 36px rgba(122, 28, 36, 0.14)',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                    <Box
                      component="img"
                      src={event.imageUrl}
                      alt={event.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    {/* Maroon & Gold Date Badge */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        bgcolor: 'rgba(122, 28, 36, 0.92)',
                        backdropFilter: 'blur(8px)',
                        color: '#fff',
                        borderRadius: '12px',
                        px: 1.5,
                        py: 0.75,
                        textAlign: 'center',
                        border: '1px solid rgba(212, 175, 55, 0.6)',
                        minWidth: 54,
                      }}
                    >
                      <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: '#D4AF37', lineHeight: 1.1 }}>
                        {month}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                        {day}
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#7A1C24', mb: 1.5 }}>
                      {event.title}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 0.75 }}>
                      <AccessTimeIcon sx={{ fontSize: 18, color: '#B8860B' }} />
                      <Typography variant="body2">{event.time}</Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 2 }}>
                      <LocationOnIcon sx={{ fontSize: 18, color: '#B8860B' }} />
                      <Typography variant="body2">{event.location}</Typography>
                    </Box>

                    <Box sx={{ mt: 'auto' }}>
                      <Link
                        to={event.Link}
                        style={{
                          color: '#7A1C24',
                          fontWeight: 600,
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                        }}
                      >
                        View Details &rarr;
                      </Link>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => setPage(value)}
            sx={{
              '& .MuiPaginationItem-root.Mui-selected': {
                bgcolor: '#7A1C24',
                color: '#fff',
              },
            }}
          />
        </Box>
      )}
    </Container>
  );
}
