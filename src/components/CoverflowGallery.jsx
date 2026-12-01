import React, { useState } from 'react';
import { Box, Typography, IconButton, Chip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { motion } from 'framer-motion';

const CATEGORIES = ['All', 'Temple', 'Festivals', 'Pooja', 'Events'];

export default function CoverflowGallery({ images = [], onImageClick }) {
  const [activeIndex, setActiveIndex] = useState(Math.min(2, Math.floor(images.length / 2)));
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (!images.length) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const getOffset = (index) => {
    const total = images.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <Box sx={{ py: 6, overflow: 'hidden', textAlign: 'center' }}>
      <Typography variant="h4" sx={{ fontWeight: 700, color: '#7A1C24', mb: 3 }}>
        Temple Gallery
      </Typography>

      {/* Filter Pills */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap', mb: 4, px: 2 }}>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <Chip
              key={cat}
              label={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(0);
              }}
              sx={{
                px: 1.5,
                fontWeight: 600,
                borderRadius: '999px',
                bgcolor: isActive ? '#7A1C24' : '#fff',
                color: isActive ? '#fff' : '#2B1B17',
                border: isActive ? '1px solid #7A1C24' : '1px solid rgba(122, 28, 36, 0.25)',
                '&:hover': {
                  bgcolor: isActive ? '#5e141b' : 'rgba(122, 28, 36, 0.08)',
                },
              }}
            />
          );
        })}
      </Box>

      {/* 3D Coverflow Stage */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: 300, sm: 380, md: 420 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          maxWidth: '1100px',
        }}
      >
        {images.map((img, index) => {
          const offset = getOffset(index);
          const absOffset = Math.abs(offset);
          if (absOffset > 2) return null;

          const scale = offset === 0 ? 1 : absOffset === 1 ? 0.84 : 0.68;
          const xTranslate = offset * (absOffset === 1 ? 190 : 165);
          const zIndex = 10 - absOffset;
          const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.9 : 0.6;

          return (
            <motion.div
              key={index}
              onClick={() => {
                if (offset === 0 && onImageClick) {
                  onImageClick(img);
                } else {
                  setActiveIndex(index);
                }
              }}
              initial={false}
              animate={{
                x: xTranslate,
                scale,
                opacity,
                zIndex,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                position: 'absolute',
                width: '280px',
                height: '360px',
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow:
                  offset === 0
                    ? '0 20px 45px rgba(43, 27, 23, 0.28)'
                    : '0 10px 25px rgba(43, 27, 23, 0.16)',
                border: offset === 0 ? '2px solid rgba(212, 175, 55, 0.6)' : '1px solid rgba(255,255,255,0.4)',
              }}
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </motion.div>
          );
        })}
      </Box>

      {/* Bottom Arrow Controls */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
        <IconButton
          onClick={handlePrev}
          aria-label="Previous image"
          sx={{
            border: '1px solid rgba(122, 28, 36, 0.3)',
            color: '#7A1C24',
            bgcolor: '#fff',
            '&:hover': { bgcolor: '#7A1C24', color: '#fff' },
          }}
        >
          <ArrowBackIcon />
        </IconButton>
        <IconButton
          onClick={handleNext}
          aria-label="Next image"
          sx={{
            border: '1px solid rgba(122, 28, 36, 0.3)',
            color: '#7A1C24',
            bgcolor: '#fff',
            '&:hover': { bgcolor: '#7A1C24', color: '#fff' },
          }}
        >
          <ArrowForwardIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
