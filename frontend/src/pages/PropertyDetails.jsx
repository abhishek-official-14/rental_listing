// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   Container,
//   Grid,
//   Typography,
//   Box,
//   Button,
//   Paper,
//   Chip,
//   Divider,
//   IconButton,
//   Dialog,
//   DialogContent,
//   Skeleton,
//   Alert,
//   Card,
//   CardContent,
//   Rating
// } from '@mui/material';
// import {
//   LocationOn as LocationIcon,
//   AttachMoney as MoneyIcon,
//   Phone as PhoneIcon,
//   Email as EmailIcon,
//   ArrowBack as ArrowBackIcon,
//   Close as CloseIcon,
//   CalendarToday as CalendarIcon,
//   Person as PersonIcon
// } from '@mui/icons-material';
// import { useProperties } from '../context/PropertyContext';

// const PropertyDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { properties } = useProperties();
//   const [property, setProperty] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [openDialog, setOpenDialog] = useState(false);

//   useEffect(() => {
//     // Find property by ID
//     const foundProperty = properties.find(p => p.id === id);
//     if (foundProperty) {
//       setProperty(foundProperty);
//     } else {
//       // Fallback to mock data if not found in context
//       // In real app, this would be an API call
//       setTimeout(() => {
//         const mockProperty = {
//           id: '1',
//           title: 'Cozy Room in City Center',
//           propertyType: 'Room',
//           rentPrice: 8000,
//           location: 'Mumbai, Bandra',
//           address: 'Bandra West, near Linking Road',
//           description: 'A cozy single room in a 2BHK apartment. Suitable for working professionals. The room comes with a bed, wardrobe, study table, and chair. The apartment has a shared kitchen and living area. 24/7 water and electricity. No smoking. Prefer working professionals or students.',
//           contactNumber: '+91 9876543210',
//           images: [
//             'https://source.unsplash.com/random/800x600?room,interior,bedroom',
//             'https://source.unsplash.com/random/800x600?apartment,living',
//             'https://source.unsplash.com/random/800x600?kitchen,modern'
//           ],
//           foodOption: null,
//           ownerId: 'owner1',
//           ownerName: 'Rahul Sharma',
//           ownerEmail: 'rahul.sharma@example.com',
//           postedDate: '2024-01-15',
//           amenities: ['Wi-Fi', 'AC', 'Furnished', 'Parking', 'Security'],
//           rules: ['No smoking', 'No pets', 'No parties']
//         };
//         setProperty(mockProperty);
//         setLoading(false);
//       }, 500);
//     }
//     setLoading(false);
//   }, [id, properties]);

//   const formatPrice = (price) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       maximumFractionDigits: 0
//     }).format(price);
//   };

//   const handleContactClick = () => {
//     alert(`Contact: ${property.contactNumber}\nEmail: ${property.ownerEmail || 'Not provided'}`);
//   };

//   const handleImageClick = (image) => {
//     setSelectedImage(image);
//     setOpenDialog(true);
//   };

//   if (loading) {
//     return (
//       <Container sx={{ py: 4 }}>
//         <Skeleton variant="rectangular" height={400} sx={{ mb: 3 }} />
//         <Skeleton variant="text" height={60} sx={{ mb: 2 }} />
//         <Skeleton variant="text" height={30} width="60%" />
//       </Container>
//     );
//   }

//   if (!property) {
//     return (
//       <Container sx={{ py: 4 }}>
//         <Alert severity="error" sx={{ mb: 3 }}>
//           Property not found
//         </Alert>
//         <Button
//           startIcon={<ArrowBackIcon />}
//           onClick={() => navigate('/')}
//           variant="contained"
//         >
//           Back to Listings
//         </Button>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Button
//         startIcon={<ArrowBackIcon />}
//         onClick={() => navigate('/')}
//         variant="outlined"
//         sx={{ mb: 3 }}
//       >
//         Back to Listings
//       </Button>

//       <Grid container spacing={4}>
//         {/* Image Gallery */}
//         <Grid item xs={12}>
//           <Paper sx={{ p: 2, mb: 3 }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12} md={8}>
//                 <Box
//                   component="img"
//                   src={property.images[0]}
//                   alt="Main property image"
//                   sx={{
//                     width: '100%',
//                     height: 400,
//                     objectFit: 'cover',
//                     borderRadius: 2,
//                     cursor: 'pointer'
//                   }}
//                   onClick={() => handleImageClick(property.images[0])}
//                 />
//               </Grid>
//               <Grid item xs={12} md={4}>
//                 <Grid container spacing={2}>
//                   {property.images.slice(1).map((img, index) => (
//                     <Grid item xs={6} key={index}>
//                       <Box
//                         component="img"
//                         src={img}
//                         alt={`Property ${index + 2}`}
//                         sx={{
//                           width: '100%',
//                           height: 190,
//                           objectFit: 'cover',
//                           borderRadius: 1,
//                           cursor: 'pointer'
//                         }}
//                         onClick={() => handleImageClick(img)}
//                       />
//                     </Grid>
//                   ))}
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Paper>
//         </Grid>

//         {/* Property Details */}
//         <Grid item xs={12} md={8}>
//           <Paper sx={{ p: 3 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
//               <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
//                 {property.title}
//               </Typography>
//               <Chip
//                 label={property.propertyType}
//                 color="primary"
//                 variant="outlined"
//                 size="large"
//               />
//             </Box>

//             <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//               <LocationIcon sx={{ mr: 1, color: 'text.secondary' }} />
//               <Typography variant="h6" color="text.secondary">
//                 {property.location}
//               </Typography>
//             </Box>

//             <Divider sx={{ my: 3 }} />

//             <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
//               <MoneyIcon sx={{ fontSize: 32, mr: 2, color: 'success.main' }} />
//               <Box>
//                 <Typography variant="caption" color="text.secondary">
//                   Monthly Rent
//                 </Typography>
//                 <Typography variant="h3" color="success.main" sx={{ fontWeight: 700 }}>
//                   {formatPrice(property.rentPrice)}
//                 </Typography>
//               </Box>
//               {property.propertyType === 'PG' && property.foodOption && (
//                 <Chip
//                   label={property.foodOption === 'with_food' ? 'Food Included' : 'No Food'}
//                   color="secondary"
//                   sx={{ ml: 3 }}
//                 />
//               )}
//             </Box>

//             <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mt: 4 }}>
//               Description
//             </Typography>
//             <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
//               {property.description}
//             </Typography>

//             <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mt: 4 }}>
//               Full Address
//             </Typography>
//             <Typography variant="body1" color="text.secondary" paragraph>
//               {property.address}
//             </Typography>

//             {property.amenities && (
//               <>
//                 <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mt: 4 }}>
//                   Amenities
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                   {property.amenities.map((amenity, index) => (
//                     <Chip key={index} label={amenity} variant="outlined" />
//                   ))}
//                 </Box>
//               </>
//             )}

//             {property.rules && (
//               <>
//                 <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mt: 4 }}>
//                   House Rules
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
//                   {property.rules.map((rule, index) => (
//                     <Chip key={index} label={rule} color="default" variant="outlined" />
//                   ))}
//                 </Box>
//               </>
//             )}
//           </Paper>
//         </Grid>

//         {/* Contact & Owner Info */}
//         <Grid item xs={12} md={4}>
//           <Card sx={{ position: 'sticky', top: 20 }}>
//             <CardContent>
//               <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
//                 Owner Information
//               </Typography>
              
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 <PersonIcon sx={{ mr: 2, color: 'primary.main' }} />
//                 <Box>
//                   <Typography variant="subtitle1">{property.ownerName}</Typography>
//                   <Typography variant="body2" color="text.secondary">Property Owner</Typography>
//                 </Box>
//               </Box>

//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 <PhoneIcon sx={{ mr: 2, color: 'primary.main' }} />
//                 <Typography variant="body1">{property.contactNumber}</Typography>
//               </Box>

//               {property.ownerEmail && (
//                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
//                   <EmailIcon sx={{ mr: 2, color: 'primary.main' }} />
//                   <Typography variant="body1">{property.ownerEmail}</Typography>
//                 </Box>
//               )}

//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
//                 <CalendarIcon sx={{ mr: 2, color: 'primary.main' }} />
//                 <Typography variant="body2" color="text.secondary">
//                   Posted on: {property.postedDate}
//                 </Typography>
//               </Box>

//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="body2" color="text.secondary" gutterBottom>
//                   Property Rating
//                 </Typography>
//                 <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                   <Rating value={4.5} precision={0.5} readOnly />
//                   <Typography variant="body2" sx={{ ml: 1 }}>
//                     4.5 (24 reviews)
//                   </Typography>
//                 </Box>
//               </Box>

//               <Button
//                 variant="contained"
//                 fullWidth
//                 size="large"
//                 startIcon={<PhoneIcon />}
//                 onClick={handleContactClick}
//                 sx={{ bgcolor: 'primary.main', mb: 2 }}
//               >
//                 Contact Owner
//               </Button>

//               <Button
//                 variant="outlined"
//                 fullWidth
//                 size="large"
//                 onClick={() => alert('Save property functionality coming soon!')}
//               >
//                 Save Property
//               </Button>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Image Dialog */}
//       <Dialog
//         open={openDialog}
//         onClose={() => setOpenDialog(false)}
//         maxWidth="lg"
//       >
//         <DialogContent sx={{ p: 0, position: 'relative' }}>
//           <IconButton
//             sx={{
//               position: 'absolute',
//               top: 8,
//               right: 8,
//               bgcolor: 'rgba(0,0,0,0.5)',
//               color: 'white',
//               '&:hover': {
//                 bgcolor: 'rgba(0,0,0,0.7)'
//               }
//             }}
//             onClick={() => setOpenDialog(false)}
//           >
//             <CloseIcon />
//           </IconButton>
//           {selectedImage && (
//             <Box
//               component="img"
//               src={selectedImage}
//               alt="Selected property image"
//               sx={{
//                 width: '100%',
//                 height: 'auto',
//                 maxHeight: '80vh',
//                 objectFit: 'contain'
//               }}
//             />
//           )}
//         </DialogContent>
//       </Dialog>
//     </Container>
//   );
// };

// export default PropertyDetails;



import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Paper,
  Chip,
  Divider,
  IconButton,
  Dialog,
  DialogContent,
  Skeleton,
  Alert,
  Card,
  CardContent,
  Rating,
  Stack,
  useMediaQuery,
  Tab,
  Tabs,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  LocationOn,
  AttachMoney,
  Phone,
  Email,
  ArrowBack,
  Close,
  CalendarToday,
  Person,
  Share,
  Favorite,
  Directions,
  Apartment,
  Bathtub,
  Kitchen,
  Wifi,
  LocalParking,
  Security,
} from '@mui/icons-material';
import { useProperties } from '../context/PropertyContext';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockProperty = {
        id: '1',
        title: 'Cozy Room in City Center',
        propertyType: 'Room',
        rentPrice: 8000,
        location: 'Mumbai, Bandra',
        address: 'Bandra West, near Linking Road',
        description: 'A cozy single room in a 2BHK apartment. Suitable for working professionals. The room comes with a bed, wardrobe, study table, and chair. The apartment has a shared kitchen and living area. 24/7 water and electricity. No smoking. Prefer working professionals or students.',
        contactNumber: '+91 9876543210',
        images: [
          'https://source.unsplash.com/random/800x600?room,interior,bedroom',
          'https://source.unsplash.com/random/800x600?apartment,living',
          'https://source.unsplash.com/random/800x600?kitchen,modern',
          'https://source.unsplash.com/random/800x600?bathroom,clean'
        ],
        foodOption: null,
        ownerId: 'owner1',
        ownerName: 'Rahul Sharma',
        ownerEmail: 'rahul.sharma@example.com',
        postedDate: '2024-01-15',
        amenities: ['Wi-Fi', 'AC', 'Furnished', 'Parking', 'Security', 'Power Backup', 'Lift'],
        rules: ['No smoking', 'No pets', 'No parties', 'No loud music after 10 PM'],
      };
      setProperty(mockProperty);
      setLoading(false);
    }, 500);
  }, [id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loading) {
    return (
      <Container sx={{ py: { xs: 2, md: 4 } }}>
        <Skeleton variant="rectangular" height={56} sx={{ mb: 3, borderRadius: 1 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 2, mb: 3 }} />
            <Skeleton variant="text" height={40} sx={{ mb: 2 }} />
            <Skeleton variant="text" height={30} width="80%" sx={{ mb: 2 }} />
            <Skeleton variant="text" height={100} sx={{ mb: 3 }} />
          </Grid>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!property) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          Property not found
        </Alert>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/')}
          variant="contained"
        >
          Back to Listings
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
      {/* Back Button */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/')}
        variant="outlined"
        size={isMobile ? "small" : "medium"}
        sx={{ mb: 3 }}
      >
        Back to Listings
      </Button>

      <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
        {/* Image Gallery */}
        <Grid item xs={12}>
          <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 2, sm: 3 }
            }}>
              {/* Main Image */}
              <Box sx={{ 
                flex: { xs: '1 0 100%', sm: '2' },
                height: { xs: 250, sm: 350, md: 400 },
                borderRadius: 2,
                overflow: 'hidden',
                cursor: 'pointer',
              }}>
                <Box
                  component="img"
                  src={property.images[0]}
                  alt="Main property image"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                  onClick={() => setOpenDialog(true)}
                />
              </Box>

              {/* Thumbnail Images */}
              <Stack 
                direction={{ xs: 'row', sm: 'column' }}
                spacing={2}
                sx={{ 
                  flex: { xs: '1 0 auto', sm: '1' },
                  overflowX: { xs: 'auto', sm: 'visible' },
                  pb: { xs: 1, sm: 0 },
                  '&::-webkit-scrollbar': {
                    height: 4,
                  },
                }}
              >
                {property.images.slice(1).map((img, index) => (
                  <Box
                    key={index}
                    sx={{
                      flexShrink: 0,
                      width: { xs: 120, sm: '100%' },
                      height: { xs: 80, sm: 100, md: 120 },
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: '2px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: 'primary.main',
                        transform: 'scale(1.02)',
                      },
                    }}
                    onClick={() => setOpenDialog(true)}
                  >
                    <Box
                      component="img"
                      src={img}
                      alt={`Property ${index + 2}`}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* Property Details */}
        <Grid item xs={12} md={8}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            {/* Header with Title and Actions */}
            <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 2,
                mb: 2,
              }}>
                <Box>
                  <Typography
                    variant={isMobile ? "h5" : "h4"}
                    sx={{ fontWeight: 700, mb: 1 }}
                  >
                    {property.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body1" color="text.secondary">
                      {property.location}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ 
                  display: 'flex', 
                  gap: 1,
                  alignSelf: { xs: 'flex-start', sm: 'center' }
                }}>
                  <IconButton size={isMobile ? "small" : "medium"}>
                    <Share />
                  </IconButton>
                  <IconButton size={isMobile ? "small" : "medium"}>
                    <Favorite />
                  </IconButton>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Price and Property Type */}
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                gap: 2,
              }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Monthly Rent
                  </Typography>
                  <Typography
                    variant={isMobile ? "h4" : "h3"}
                    color="success.main"
                    sx={{ fontWeight: 700 }}
                  >
                    {formatPrice(property.rentPrice)}
                  </Typography>
                </Box>
                <Chip
                  label={property.propertyType}
                  color="primary"
                  size={isMobile ? "medium" : "large"}
                  icon={property.propertyType === 'PG' ? <Apartment /> : <Apartment />}
                />
              </Box>
            </Paper>

            {/* Tabs for Details */}
            <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                variant={isMobile ? "scrollable" : "standard"}
                scrollButtons={isMobile ? "auto" : false}
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider',
                  bgcolor: 'background.default',
                }}
              >
                <Tab label="Description" />
                <Tab label="Amenities" />
                <Tab label="House Rules" />
              </Tabs>

              <Box sx={{ p: { xs: 2, sm: 3 } }}>
                {tabValue === 0 && (
                  <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                    {property.description}
                  </Typography>
                )}

                {tabValue === 1 && (
                  <Grid container spacing={2}>
                    {property.amenities.map((amenity, index) => (
                      <Grid item xs={6} sm={4} key={index}>
                        <Chip
                          label={amenity}
                          sx={{ width: '100%', justifyContent: 'flex-start' }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                )}

                {tabValue === 2 && (
                  <Stack spacing={1}>
                    {property.rules.map((rule, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: 'primary.main',
                          }}
                        />
                        <Typography variant="body1">{rule}</Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Box>
            </Paper>
          </Stack>
        </Grid>

        {/* Contact Card - Sticky on desktop */}
        <Grid item xs={12} md={4}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 20 } }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 3 }}
                >
                  Contact Owner
                </Typography>

                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Person color="primary" />
                    <Box>
                      <Typography variant="subtitle2">{property.ownerName}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Property Owner
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Phone color="primary" />
                    <Typography variant="body1">{property.contactNumber}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <CalendarToday color="primary" />
                    <Typography variant="body2" color="text.secondary">
                      Posted: {property.postedDate}
                    </Typography>
                  </Box>

                  <Divider />

                  <Button
                    variant="contained"
                    fullWidth
                    size={isMobile ? "medium" : "large"}
                    startIcon={<Phone />}
                    sx={{ py: 1.5 }}
                  >
                    Call Now
                  </Button>

                  <Button
                    variant="outlined"
                    fullWidth
                    size={isMobile ? "medium" : "large"}
                    startIcon={<Directions />}
                  >
                    Get Directions
                  </Button>

                  <Button
                    variant="text"
                    fullWidth
                    size={isMobile ? "medium" : "large"}
                    startIcon={<Email />}
                  >
                    Send Email
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>

      {/* Image Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="lg"
        fullScreen={isMobile}
      >
        <DialogContent sx={{ p: 0, position: 'relative' }}>
          <IconButton
            sx={{
              position: 'absolute',
              top: { xs: 8, sm: 16 },
              right: { xs: 8, sm: 16 },
              bgcolor: 'rgba(0,0,0,0.5)',
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(0,0,0,0.7)',
              },
            }}
            onClick={() => setOpenDialog(false)}
          >
            <Close />
          </IconButton>
          {selectedImage && (
            <Box
              component="img"
              src={selectedImage}
              alt="Selected property image"
              sx={{
                width: '100%',
                height: 'auto',
                maxHeight: '80vh',
                objectFit: 'contain',
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default PropertyDetails;