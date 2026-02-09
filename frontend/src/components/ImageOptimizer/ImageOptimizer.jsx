import React, { useState } from 'react';
import { Box, Skeleton } from '@mui/material';

const ImageOptimizer = ({ 
  src, 
  alt, 
  width = '100%', 
  height = 'auto',
  className,
  ...props 
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <Box sx={{ position: 'relative', width, height }}>
      {!loaded && !error && (
        <Skeleton 
          variant="rectangular" 
          width="100%" 
          height="100%"
          sx={{ position: 'absolute', top: 0, left: 0 }}
        />
      )}
      
      {error ? (
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'grey.100',
            color: 'grey.500',
          }}
        >
          Image failed to load
        </Box>
      ) : (
        <img
          src={src}
          alt={alt}
          className={className}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.3s ease',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          {...props}
        />
      )}
    </Box>
  );
};

export default ImageOptimizer;