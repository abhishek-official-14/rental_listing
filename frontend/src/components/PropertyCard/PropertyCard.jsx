// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import {
// //   Card,
// //   CardMedia,
// //   CardContent,
// //   CardActions,
// //   Typography,
// //   Button,
// //   Chip,
// //   Box,
// //   Rating
// // } from '@mui/material';
// // import {
// //   LocationOn as LocationIcon,
// //   AttachMoney as MoneyIcon,
// //   FoodBank as FoodIcon,
// //   Bed as BedIcon,
// //   Apartment as ApartmentIcon
// // } from '@mui/icons-material';
// // import styles from './PropertyCard.module.css';

// // const PropertyCard = ({ property }) => {
// //   // ... component logic ...
  
// //   return (
// //     <Card className={styles.card}>
// //       <div className={styles.imageContainer}>
// //         <img 
// //           src={property.images[0]} 
// //           alt={property.title}
// //           className={styles.image}
// //         />
// //         <div className={styles.imageOverlay} />
// //         <div className={`${styles.propertyTypeBadge} ${styles[property.propertyType.toLowerCase()]}`}>
// //           {getPropertyIcon(property.propertyType)}
// //           {property.propertyType}
// //         </div>
// //       </div>
// //       <CardContent className={styles.content}>
// //         <Typography variant="h6" className={styles.title}>
// //           {property.title}
// //         </Typography>
        
// //         <div className={styles.location}>
// //           <LocationIcon className={styles.locationIcon} />
// //           <Typography variant="body2">
// //             {property.location}
// //           </Typography>
// //         </div>

// //         <Typography variant="body2" className={styles.description}>
// //           {property.description}
// //         </Typography>

// //         <div className={styles.priceContainer}>
// //           <div className={styles.price}>
// //             <MoneyIcon className={styles.priceIcon} />
// //             <div>
// //               <Typography className={styles.priceAmount}>
// //                 {formatPrice(property.rentPrice)}
// //               </Typography>
// //               <Typography className={styles.pricePeriod}>
// //                 per month
// //               </Typography>
// //             </div>
// //           </div>
          
// //           {property.propertyType === 'PG' && property.foodOption && (
// //             <Chip
// //               label={property.foodOption === 'with_food' ? 'Food Included' : 'No Food'}
// //               size="small"
// //               className={styles.foodBadge}
// //             />
// //           )}
// //         </div>

// //         <div className={styles.metaInfo}>
// //           <Typography variant="caption" className={styles.date}>
// //             Posted: {property.postedDate}
// //           </Typography>
// //           <div className={styles.rating}>
// //             <Rating value={4.5} precision={0.5} size="small" readOnly />
// //             <Typography variant="caption" className={styles.ratingValue}>
// //               4.5
// //             </Typography>
// //           </div>
// //         </div>
// //       </CardContent>
// //       <CardActions>
// //         <Button
// //           component={Link}
// //           to={`/property/${property.id}`}
// //           variant="contained"
// //           fullWidth
// //           className={styles.viewButton}
// //         >
// //           View Details
// //         </Button>
// //       </CardActions>
// //     </Card>
// //   );
// // };

// // export default PropertyCard;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Card,
//   CardContent,
//   CardActions,
//   Typography,
//   Button,
//   Chip,
//   Rating
// } from '@mui/material';
// import {
//   LocationOn as LocationIcon,
//   AttachMoney as MoneyIcon,
//   FoodBank as FoodIcon,
//   Bed as BedIcon,
//   Apartment as ApartmentIcon,
//   Home as HomeIcon
// } from '@mui/icons-material';
// import styles from './PropertyCard.module.css';

// /* ✅ FIX 1: getPropertyIcon */
// const getPropertyIcon = (type) => {
//   if (!type) return <HomeIcon fontSize="small" />;

//   switch (type.toLowerCase()) {
//     case 'pg':
//       return <BedIcon fontSize="small" />;
//     case 'apartment':
//       return <ApartmentIcon fontSize="small" />;
//     case 'house':
//     default:
//       return <HomeIcon fontSize="small" />;
//   }
// };

// /* ✅ FIX 2: formatPrice */
// const formatPrice = (price) => {
//   if (!price) return 'N/A';
//   return `₹${price.toLocaleString('en-IN')}`;
// };

// const PropertyCard = ({ property }) => {
//   /* ✅ SAFETY CHECK */
//   if (!property) return null;

//   return (
//     <Card className={styles.card}>
//       <div className={styles.imageContainer}>
//         <img
//           src={property.images?.[0] || '/placeholder.jpg'}
//           alt={property.title}
//           className={styles.image}
//         />

//         <div className={styles.imageOverlay} />

//         <div
//           className={`${styles.propertyTypeBadge} ${
//             styles[property.propertyType?.toLowerCase()]
//           }`}
//         >
//           {getPropertyIcon(property.propertyType)}
//           {property.propertyType}
//         </div>
//       </div>

//       <CardContent className={styles.content}>
//         <Typography variant="h6" className={styles.title}>
//           {property.title}
//         </Typography>

//         <div className={styles.location}>
//           <LocationIcon className={styles.locationIcon} />
//           <Typography variant="body2">
//             {property.location}
//           </Typography>
//         </div>

//         <Typography variant="body2" className={styles.description}>
//           {property.description}
//         </Typography>

//         <div className={styles.priceContainer}>
//           <div className={styles.price}>
//             <MoneyIcon className={styles.priceIcon} />
//             <div>
//               <Typography className={styles.priceAmount}>
//                 {formatPrice(property.rentPrice)}
//               </Typography>
//               <Typography className={styles.pricePeriod}>
//                 per month
//               </Typography>
//             </div>
//           </div>

//           {property.propertyType === 'PG' && property.foodOption && (
//             <Chip
//               icon={<FoodIcon />}
//               label={
//                 property.foodOption === 'with_food'
//                   ? 'Food Included'
//                   : 'No Food'
//               }
//               size="small"
//               className={styles.foodBadge}
//             />
//           )}
//         </div>

//         <div className={styles.metaInfo}>
//           <Typography variant="caption" className={styles.date}>
//             Posted: {property.postedDate}
//           </Typography>

//           <div className={styles.rating}>
//             <Rating value={4.5} precision={0.5} size="small" readOnly />
//             <Typography variant="caption" className={styles.ratingValue}>
//               4.5
//             </Typography>
//           </div>
//         </div>
//       </CardContent>

//       <CardActions>
//         <Button
//           component={Link}
//           to={`/property/${property.id}`}
//           variant="contained"
//           fullWidth
//           className={styles.viewButton}
//         >
//           View Details
//         </Button>
//       </CardActions>
//     </Card>
//   );
// };

// export default PropertyCard;



import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  Rating,
  Stack,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  LocationOn,
  AttachMoney,
  FoodBank,
  Bed,
  Apartment,
} from '@mui/icons-material';

const PropertyCard = ({ property }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const getPropertyIcon = (type) => {
    switch (type) {
      case 'Room': return <Bed fontSize="small" />;
      case 'Flat': return <Apartment fontSize="small" />;
      case 'PG': return <FoodBank fontSize="small" />;
      default: return <Bed fontSize="small" />;
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
        },
      }}
    >
      {/* Image Section */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height={isMobile ? 180 : isTablet ? 200 : 220}
          image={property.images[0]}
          alt={property.title}
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
        />
        {/* Property Type Badge */}
        <Chip
          icon={getPropertyIcon(property.propertyType)}
          label={property.propertyType}
          size={isMobile ? "small" : "medium"}
          color="primary"
          variant="filled"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            bgcolor: 'primary.main',
            color: 'white',
            fontWeight: 600,
          }}
        />
      </Box>

      {/* Content Section */}
      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 2.5 } }}>
        <Stack spacing={1.5}>
          {/* Title */}
          <Typography
            variant={isMobile ? "subtitle1" : "h6"}
            component="h2"
            sx={{
              fontWeight: 600,
              lineHeight: 1.3,
              minHeight: { xs: '2.8em', sm: '2.8em' },
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {property.title}
          </Typography>

          {/* Location */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <LocationOn
              fontSize={isMobile ? "small" : "medium"}
              sx={{ mr: 0.5, color: 'text.secondary' }}
            />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {property.location}
            </Typography>
          </Box>

          {/* Description */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: { xs: '0.75rem', sm: '0.8125rem' },
              lineHeight: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {property.description}
          </Typography>

          {/* Price and Food Option */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            pt: 1.5,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
              <AttachMoney
                fontSize={isMobile ? "small" : "medium"}
                sx={{ color: 'success.main', mr: 0.5 }}
              />
              <Typography
                variant={isMobile ? "h6" : "h5"}
                color="success.main"
                sx={{ fontWeight: 700, lineHeight: 1 }}
              >
                {formatPrice(property.rentPrice)}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ ml: 0.5 }}
              >
                /month
              </Typography>
            </Box>

            {property.propertyType === 'PG' && property.foodOption && (
              <Chip
                label={property.foodOption === 'with_food' ? 'Food Included' : 'No Food'}
                size={isMobile ? "small" : "medium"}
                color="secondary"
                variant="outlined"
              />
            )}
          </Box>

          {/* Rating and Date */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Rating
                value={4.5}
                precision={0.5}
                size={isMobile ? "small" : "medium"}
                readOnly
              />
              <Typography
                variant="caption"
                sx={{ ml: 0.5, fontWeight: 600 }}
              >
                4.5
              </Typography>
            </Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
            >
              {property.postedDate}
            </Typography>
          </Box>
        </Stack>
      </CardContent>

      {/* Action Button */}
      <CardActions sx={{ p: { xs: 2, sm: 2.5 }, pt: 0 }}>
        <Button
          component={Link}
          to={`/property/${property.id}`}
          variant="contained"
          fullWidth
          size={isMobile ? "medium" : "large"}
          sx={{
            py: { xs: 1, sm: 1.25 },
            fontWeight: 600,
            borderRadius: 2,
          }}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
};

export default PropertyCard;