// import React, { useEffect } from 'react';
// import { Container, Grid, Box, Typography, Skeleton } from '@mui/material';
// import Filters from '../components/Filters/Filters';
// import PropertyCard from '../components/PropertyCard/PropertyCard';
// import { useProperties } from '../context/PropertyContext';

// const Home = () => {
//   const { properties, loading, fetchProperties } = useProperties();

//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
//         Find Your Perfect Rental
//       </Typography>
      
//       <Filters />
      
//       {loading ? (
//         <Grid container spacing={3}>
//           {[1, 2, 3, 4].map((item) => (
//             <Grid item xs={12} sm={6} md={4} lg={3} key={item}>
//               <Skeleton variant="rectangular" height={200} sx={{ mb: 2 }} />
//               <Skeleton variant="text" height={40} />
//               <Skeleton variant="text" height={20} />
//               <Skeleton variant="text" height={20} width="60%" />
//             </Grid>
//           ))}
//         </Grid>
//       ) : properties.length === 0 ? (
//         <Box sx={{ textAlign: 'center', py: 8 }}>
//           <Typography variant="h6" color="text.secondary" gutterBottom>
//             No properties found
//           </Typography>
//           <Typography variant="body1" color="text.secondary">
//             Try adjusting your filters or check back later
//           </Typography>
//         </Box>
//       ) : (
//         <Grid container spacing={3}>
//           {properties.map((property) => (
//             <Grid item xs={12} sm={6} md={4} lg={3} key={property.id}>
//               <PropertyCard property={property} />
//             </Grid>
//           ))}
//         </Grid>
//       )}
//     </Container>
//   );
// };

// export default Home;




import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Skeleton,
  CircularProgress,
  Alert,
  Stack,
  useMediaQuery,
  Button,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Filters from '../components/Filters/Filters';
import PropertyCard from '../components/PropertyCard/PropertyCard';
import { useProperties } from '../context/PropertyContext';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const { properties, loading, fetchProperties } = useProperties();

  useEffect(() => {
    fetchProperties();
  }, []);

  // Determine grid columns based on screen size
  const getGridColumns = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 4; // Desktop
  };

  // Skeleton loader count based on screen size
  const skeletonCount = getGridColumns() * 2;

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
      {/* Page Title */}
      <Box sx={{ mb: { xs: 3, sm: 4 } }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
            fontWeight: 700,
            mb: 1,
          }}
        >
          Find Your Perfect Rental
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
        >
          Discover rooms, flats, and PGs that match your needs
        </Typography>
      </Box>

      {/* Filters Section */}
      <Filters />

      {/* Properties Grid */}
      {loading ? (
        <Grid container spacing={3}>
          {Array.from(new Array(skeletonCount)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Skeleton 
                variant="rectangular" 
                height={200} 
                sx={{ 
                  borderRadius: 2,
                  mb: 2 
                }} 
              />
              <Skeleton variant="text" height={30} sx={{ mb: 1 }} />
              <Skeleton variant="text" height={20} width="80%" />
              <Skeleton variant="text" height={20} width="60%" sx={{ mb: 2 }} />
              <Skeleton 
                variant="rectangular" 
                height={36} 
                sx={{ borderRadius: 1 }} 
              />
            </Grid>
          ))}
        </Grid>
      ) : properties.length === 0 ? (
        <Box sx={{ 
          textAlign: 'center', 
          py: { xs: 8, md: 12 },
          px: { xs: 2, sm: 4 }
        }}>
          <Box
            component="img"
            src="/empty-state.svg"
            alt="No properties found"
            sx={{
              width: { xs: 150, sm: 200, md: 250 },
              height: 'auto',
              mb: 3,
              opacity: 0.6,
            }}
          />
          <Typography
            variant="h5"
            sx={{ 
              mb: 2,
              fontSize: { xs: '1.25rem', sm: '1.5rem' }
            }}
          >
            No properties found
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ 
              mb: 4,
              maxWidth: 400,
              mx: 'auto',
              fontSize: { xs: '0.875rem', sm: '1rem' }
            }}
          >
            Try adjusting your filters or check back later for new listings
          </Typography>
          <Button
            variant="contained"
            onClick={() => {
              // Reset filters logic here
            }}
            sx={{ px: 4 }}
          >
            Clear All Filters
          </Button>
        </Box>
      ) : (
        <>
          {/* Results Count */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3, display: { xs: 'none', sm: 'block' } }}
          >
            Showing {properties.length} properties
          </Typography>

          {/* Properties Grid */}
          <Grid container spacing={{ xs: 2, sm: 3 }}>
            {properties.map((property) => (
              <Grid 
                item 
                xs={12} 
                sm={6} 
                md={4} 
                lg={3} 
                key={property.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <PropertyCard property={property} />
              </Grid>
            ))}
          </Grid>

          {/* Load More Button (for pagination) */}
          {properties.length > 0 && (
            <Box sx={{ 
              textAlign: 'center', 
              mt: { xs: 4, sm: 6 },
              mb: { xs: 2, sm: 4 }
            }}>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  px: { xs: 3, sm: 5 },
                  py: { xs: 1, sm: 1.5 }
                }}
                onClick={() => {
                  // Load more logic here
                }}
              >
                Load More Properties
              </Button>
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default Home;