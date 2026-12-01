import * as React from 'react';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Box from '@mui/material/Box';
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function FeaturedPost({ post, index = 0 }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card
        elevation={0}
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column-reverse', sm: 'row' },
          borderRadius: '18px',
          overflow: 'hidden',
          bgcolor: '#fff',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          boxShadow: '0 8px 28px rgba(43, 27, 23, 0.06)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 16px 36px rgba(122, 28, 36, 0.12)',
          },
        }}
      >
        <CardContent sx={{ flex: 1, p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography
            variant="overline"
            sx={{ color: '#B8860B', fontWeight: 700, letterSpacing: 1.5, mb: 0.5 }}
          >
            {post.date}
          </Typography>
          <Typography
            component="h2"
            variant="h4"
            sx={{ color: '#7A1C24', fontWeight: 700, mb: 1.5 }}
          >
            {post.title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2 }}>
            {post.description}
          </Typography>
          <Box>
            <Link
              to={post.link}
              style={{
                color: '#7A1C24',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.95rem',
              }}
            >
              Learn More &rarr;
            </Link>
          </Box>
        </CardContent>
        <CardMedia
          component="img"
          sx={{
            width: { xs: '100%', sm: 240, md: 280 },
            height: { xs: 220, sm: 'auto' },
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
          image={post.image}
          alt={post.imageLabel}
        />
      </Card>
    </motion.div>
  );
}

export default FeaturedPost;
