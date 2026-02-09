// import React, { useState } from 'react';
// import {
//   Box,
//   TextField,
//   Autocomplete,
//   Slider,
//   Chip,
//   Stack,
//   Button,
//   Collapse,
//   IconButton,
//   Paper,
// } from '@mui/material';
// import {
//   ExpandMore,
//   ExpandLess,
//   LocationOn,
//   Bed,
//   Bathtub,
//   SquareFoot,
// } from '@mui/icons-material';

// const AdvancedSearch = ({ onSearch }) => {
//   const [expanded, setExpanded] = useState(false);
//   const [searchParams, setSearchParams] = useState({
//     location: '',
//     minPrice: 0,
//     maxPrice: 100000,
//     propertyType: '',
//     bedrooms: null,
//     bathrooms: null,
//     areaRange: [0, 5000],
//     amenities: [],
//     furnished: null,
//     availableFrom: null,
//   });

//   const amenitiesOptions = [
//     'Wi-Fi', 'AC', 'Furnished', 'Parking', 'Security',
//     'Lift', 'Power Backup', 'Gym', 'Swimming Pool',
//     'Garden', 'Pet Friendly', 'Balcony', 'Laundry'
//   ];

//   const propertyTypes = ['Room', 'Flat', 'PG', 'Studio', 'House'];

//   const handleSearch = () => {
//     onSearch(searchParams);
//   };

//   return (
//     <Paper sx={{ p: 3, mb: 3 }}>
//       <Stack spacing={3}>
//         {/* Basic Search */}
//         <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
//           <Autocomplete
//             freeSolo
//             options={['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai']}
//             renderInput={(params) => (
//               <TextField
//                 {...params}
//                 label="Location"
//                 placeholder="Search by city or area"
//                 InputProps={{
//                   ...params.InputProps,
//                   startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />,
//                 }}
//               />
//             )}
//             sx={{ flex: 2 }}
//           />
//           <Button variant="contained" onClick={handleSearch} sx={{ minWidth: 120 }}>
//             Search
//           </Button>
//         </Stack>

//         {/* Expandable Advanced Filters */}
//         <Box>
//           <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//             <IconButton onClick={() => setExpanded(!expanded)} size="small">
//               {expanded ? <ExpandLess /> : <ExpandMore />}
//             </IconButton>
//             <Typography variant="h6">Advanced Filters</Typography>
//           </Box>

//           <Collapse in={expanded}>
//             <Stack spacing={3} sx={{ mt: 2 }}>
//               {/* Property Type */}
//               <Autocomplete
//                 multiple
//                 options={propertyTypes}
//                 renderInput={(params) => (
//                   <TextField {...params} label="Property Type" />
//                 )}
//                 onChange={(event, value) => {
//                   setSearchParams({ ...searchParams, propertyType: value });
//                 }}
//               />

//               {/* Price Range */}
//               <Box>
//                 <Typography gutterBottom>Price Range</Typography>
//                 <Slider
//                   value={[searchParams.minPrice, searchParams.maxPrice]}
//                   onChange={(event, newValue) => {
//                     setSearchParams({
//                       ...searchParams,
//                       minPrice: newValue[0],
//                       maxPrice: newValue[1],
//                     });
//                   }}
//                   valueLabelDisplay="auto"
//                   min={0}
//                   max={100000}
//                   step={1000}
//                 />
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
//                   <Chip label={`₹${searchParams.minPrice}`} />
//                   <Chip label={`₹${searchParams.maxPrice}`} />
//                 </Box>
//               </Box>

//               {/* Bedrooms & Bathrooms */}
//               <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//                 <Autocomplete
//                   options={[1, 2, 3, 4, '5+']}
//                   renderInput={(params) => (
//                     <TextField {...params} label="Bedrooms" />
//                   )}
//                   renderOption={(props, option) => (
//                     <Box component="li" {...props}>
//                       <Bed sx={{ mr: 1 }} />
//                       {option} Bedrooms
//                     </Box>
//                   )}
//                 />
//                 <Autocomplete
//                   options={[1, 2, 3, '4+']}
//                   renderInput={(params) => (
//                     <TextField {...params} label="Bathrooms" />
//                   )}
//                   renderOption={(props, option) => (
//                     <Box component="li" {...props}>
//                       <Bathtub sx={{ mr: 1 }} />
//                       {option} Bathrooms
//                     </Box>
//                   )}
//                 />
//               </Stack>

//               {/* Area Range */}
//               <Box>
//                 <Typography gutterBottom>Area (sq. ft.)</Typography>
//                 <Slider
//                   value={searchParams.areaRange}
//                   onChange={(event, newValue) => {
//                     setSearchParams({ ...searchParams, areaRange: newValue });
//                   }}
//                   valueLabelDisplay="auto"
//                   min={0}
//                   max={5000}
//                   step={100}
//                 />
//               </Box>

//               {/* Amenities */}
//               <Autocomplete
//                 multiple
//                 options={amenitiesOptions}
//                 renderInput={(params) => (
//                   <TextField {...params} label="Amenities" />
//                 )}
//                 onChange={(event, value) => {
//                   setSearchParams({ ...searchParams, amenities: value });
//                 }}
//                 renderTags={(value, getTagProps) =>
//                   value.map((option, index) => (
//                     <Chip label={option} {...getTagProps({ index })} />
//                   ))
//                 }
//               />

//               {/* Furnishing Status */}
//               <Autocomplete
//                 options={['Furnished', 'Semi-Furnished', 'Unfurnished']}
//                 renderInput={(params) => (
//                   <TextField {...params} label="Furnishing" />
//                 )}
//                 onChange={(event, value) => {
//                   setSearchParams({ ...searchParams, furnished: value });
//                 }}
//               />

//               {/* Available From */}
//               <TextField
//                 type="date"
//                 label="Available From"
//                 InputLabelProps={{ shrink: true }}
//                 onChange={(e) => {
//                   setSearchParams({ ...searchParams, availableFrom: e.target.value });
//                 }}
//               />
//             </Stack>
//           </Collapse>
//         </Box>
//       </Stack>
//     </Paper>
//   );
// };