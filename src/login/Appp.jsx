import './Appp.css';
import Layout from '../components/Layout/Layout';
import ApppContent from './AppContent';
import { Box, Container, Paper, Typography } from '@mui/material';
import TempleHinduTwoToneIcon from '@mui/icons-material/TempleHinduTwoTone';

function Appp() {
  return (
    <Layout>
      <Box
        sx={{
          bgcolor: '#FAF7F2',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          pt: 12,
          pb: 8,
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              boxShadow: '0 20px 50px rgba(43, 27, 23, 0.14)',
              bgcolor: '#fff',
            }}
          >
            {/* Left Side: Full-Bleed Temple Image with Overlay Text */}
            <Box
              sx={{
                position: 'relative',
                minHeight: { xs: 260, md: 480 },
                backgroundImage: 'url("/login.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: '75% top',
                p: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.08) 55%, rgba(43,27,23,0.78) 100%)',
                  zIndex: 0,
                }}
              />

              <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                <TempleHinduTwoToneIcon sx={{ fontSize: 30, color: '#D4AF37' }} />
                <Typography
                  variant="h6"
                  sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: '#fff' }}
                >
                  Thirukkovil
                </Typography>
              </Box>

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography
                  variant="h5"
                  sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: '#fff', mb: 0.5 }}
                >
                  Welcome Back
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', mb: 2 }}>
                  Sign in to book poojas, view events, and manage your temple offerings.
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  &copy; {new Date().getFullYear()} Thirukkovil
                </Typography>
              </Box>
            </Box>

            {/* Right Side: Royal Maroon Login/Register Panel */}
            <Box
              sx={{
                bgcolor: '#7A1C24',
                color: '#fff',
                p: { xs: 3.5, sm: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <ApppContent />
            </Box>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}

export default Appp;
