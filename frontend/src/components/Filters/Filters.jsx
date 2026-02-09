// import React, { useState } from 'react';
// import {
//   Box,
//   TextField,
//   Select,
//   MenuItem,
//   Slider,
//   Button,
//   Typography,
//   Paper,
//   Grid,
//   InputLabel,
//   FormControl
// } from '@mui/material';
// import { Search as SearchIcon, FilterList as FilterIcon } from '@mui/icons-material';
// import { useProperties } from '../../context/PropertyContext';

// const Filters = () => {
//   const { filters, setFilters, fetchProperties } = useProperties();
//   const [localFilters, setLocalFilters] = useState(filters);

//   const propertyTypes = ['', 'Room', 'Flat', 'PG'];
//   const foodOptions = [
//     { value: '', label: 'Any' },
//     { value: 'with_food', label: 'With Food' },
//     { value: 'without_food', label: 'Without Food' }
//   ];

//   const handleFilterChange = (name, value) => {
//     setLocalFilters(prev => ({ ...prev, [name]: value }));
//   };

//   const handleApplyFilters = () => {
//     setFilters(localFilters);
//     fetchProperties(localFilters);
//   };

//   const handleReset = () => {
//     const resetFilters = {
//       propertyType: '',
//       foodOption: '',
//       minPrice: 0,
//       maxPrice: 100000,
//       location: ''
//     };
//     setLocalFilters(resetFilters);
//     setFilters(resetFilters);
//     fetchProperties(resetFilters);
//   };

//   const priceMarks = [
//     { value: 0, label: '₹0' },
//     { value: 25000, label: '₹25k' },
//     { value: 50000, label: '₹50k' },
//     { value: 75000, label: '₹75k' },
//     { value: 100000, label: '₹100k' }
//   ];

//   return (
//     <Paper sx={{ p: 3, mb: 4 }}>
//       <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
//         <FilterIcon sx={{ mr: 1 }} />
//         <Typography variant="h6" component="h2">
//           Filter Properties
//         </Typography>
//       </Box>

//       <Grid container spacing={3}>
//         <Grid item xs={12} md={6}>
//           <TextField
//             fullWidth
//             label="Search Location"
//             placeholder="Enter city or area"
//             value={localFilters.location}
//             onChange={(e) => handleFilterChange('location', e.target.value)}
//             InputProps={{
//               startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
//             }}
//           />
//         </Grid>

//         <Grid item xs={12} md={3}>
//           <FormControl fullWidth>
//             <InputLabel>Property Type</InputLabel>
//             <Select
//               value={localFilters.propertyType}
//               onChange={(e) => handleFilterChange('propertyType', e.target.value)}
//               label="Property Type"
//             >
//               {propertyTypes.map(type => (
//                 <MenuItem key={type || 'all'} value={type}>
//                   {type || 'All Types'}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </Grid>

//         <Grid item xs={12} md={3}>
//           <FormControl fullWidth>
//             <InputLabel>Food Option</InputLabel>
//             <Select
//               value={localFilters.foodOption}
//               onChange={(e) => handleFilterChange('foodOption', e.target.value)}
//               label="Food Option"
//               disabled={localFilters.propertyType !== 'PG'}
//             >
//               {foodOptions.map(option => (
//                 <MenuItem key={option.value} value={option.value}>
//                   {option.label}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </Grid>

//         <Grid item xs={12}>
//           <Typography gutterBottom>Price Range: ₹{localFilters.minPrice} - ₹{localFilters.maxPrice}</Typography>
//           <Slider
//             value={[localFilters.minPrice, localFilters.maxPrice]}
//             onChange={(_, newValue) => {
//               handleFilterChange('minPrice', newValue[0]);
//               handleFilterChange('maxPrice', newValue[1]);
//             }}
//             valueLabelDisplay="auto"
//             min={0}
//             max={100000}
//             step={1000}
//             marks={priceMarks}
//             sx={{ mt: 2 }}
//           />
//         </Grid>

//         <Grid item xs={12}>
//           <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
//             <Button
//               variant="outlined"
//               onClick={handleReset}
//               color="secondary"
//             >
//               Reset Filters
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleApplyFilters}
//               sx={{ bgcolor: 'primary.main' }}
//             >
//               Apply Filters
//             </Button>
//           </Box>
//         </Grid>
//       </Grid>
//     </Paper>
//   );
// };

// export default Filters;




import React, { useState } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  Slider,
  Button,
  Typography,
  Paper,
  Grid,
  InputLabel,
  FormControl,
  IconButton,
  Drawer,
  useMediaQuery,
  Stack,
  Chip,
} from '@mui/material';
import {
  Search,
  FilterList,
  Tune,
  Close,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useProperties } from '../../context/PropertyContext';

const Filters = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { filters, setFilters, fetchProperties } = useProperties();
  const [localFilters, setLocalFilters] = useState(filters);

  const propertyTypes = ['', 'Room', 'Flat', 'PG'];
  const foodOptions = [
    { value: '', label: 'Any' },
    { value: 'with_food', label: 'With Food' },
    { value: 'without_food', label: 'Without Food' }
  ];

  const handleFilterChange = (name, value) => {
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    setFilters(localFilters);
    fetchProperties(localFilters);
    if (isMobile) setDrawerOpen(false);
  };

  const handleReset = () => {
    const resetFilters = {
      propertyType: '',
      foodOption: '',
      minPrice: 0,
      maxPrice: 100000,
      location: ''
    };
    setLocalFilters(resetFilters);
    setFilters(resetFilters);
    fetchProperties(resetFilters);
  };

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const renderFilterContent = () => (
    <Box sx={{ p: 3 }}>
      <Stack spacing={3}>
        {/* Location Search */}
        <Box>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
            Location
          </Typography>
          <TextField
            fullWidth
            placeholder="Enter city or area"
            value={localFilters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            size="small"
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
            }}
          />
        </Box>

        {/* Property Type */}
        <Box>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
            Property Type
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={localFilters.propertyType}
              onChange={(e) => handleFilterChange('propertyType', e.target.value)}
            >
              {propertyTypes.map(type => (
                <MenuItem key={type || 'all'} value={type}>
                  {type || 'All Types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Food Option (Conditional) */}
        {localFilters.propertyType === 'PG' && (
          <Box>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
              Food Option
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={localFilters.foodOption}
                onChange={(e) => handleFilterChange('foodOption', e.target.value)}
              >
                {foodOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        )}

        {/* Price Range */}
        <Box>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
            Price Range
          </Typography>
          <Box sx={{ px: 1 }}>
            <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
              ₹{localFilters.minPrice.toLocaleString()} - ₹{localFilters.maxPrice.toLocaleString()}
            </Typography>
            <Slider
              value={[localFilters.minPrice, localFilters.maxPrice]}
              onChange={(_, newValue) => {
                handleFilterChange('minPrice', newValue[0]);
                handleFilterChange('maxPrice', newValue[1]);
              }}
              valueLabelDisplay="auto"
              min={0}
              max={100000}
              step={1000}
              sx={{ mt: 1 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Chip label="₹0" size="small" />
              <Chip label="₹25k" size="small" />
              <Chip label="₹50k" size="small" />
              <Chip label="₹75k" size="small" />
              <Chip label="₹100k" size="small" />
            </Box>
          </Box>
        </Box>

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            onClick={handleReset}
            fullWidth
            size="small"
          >
            Reset
          </Button>
          <Button
            variant="contained"
            onClick={handleApplyFilters}
            fullWidth
            size="small"
          >
            Apply Filters
          </Button>
        </Stack>
      </Stack>
    </Box>
  );

  // Mobile View - Filter Button with Drawer
  if (isMobile) {
    return (
      <>
        <Box sx={{ mb: 3 }}>
          <Button
            variant="outlined"
            startIcon={<Tune />}
            onClick={toggleDrawer(true)}
            fullWidth
            sx={{ justifyContent: 'flex-start' }}
          >
            Filter Properties
          </Button>
        </Box>

        <Drawer
          anchor="bottom"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          sx={{
            '& .MuiDrawer-paper': {
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              maxHeight: '80vh',
            },
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Box
              sx={{
                position: 'sticky',
                top: 0,
                bgcolor: 'background.paper',
                borderBottom: 1,
                borderColor: 'divider',
                zIndex: 1,
                p: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="h6">Filters</Typography>
              <IconButton onClick={toggleDrawer(false)} size="small">
                <Close />
              </IconButton>
            </Box>
            {renderFilterContent()}
          </Box>
        </Drawer>
      </>
    );
  }

  // Desktop View - Full Filter Panel
  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterList sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Filter Properties
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Search Location"
            placeholder="Enter city or area"
            value={localFilters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            size="small"
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
            }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Property Type</InputLabel>
            <Select
              value={localFilters.propertyType}
              onChange={(e) => handleFilterChange('propertyType', e.target.value)}
              label="Property Type"
            >
              {propertyTypes.map(type => (
                <MenuItem key={type || 'all'} value={type}>
                  {type || 'All Types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Food Option</InputLabel>
            <Select
              value={localFilters.foodOption}
              onChange={(e) => handleFilterChange('foodOption', e.target.value)}
              label="Food Option"
              disabled={localFilters.propertyType !== 'PG'}
            >
              {foodOptions.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ px: 2 }}>
            <Typography variant="body2" gutterBottom sx={{ fontWeight: 500 }}>
              Price Range: ₹{localFilters.minPrice.toLocaleString()} - ₹{localFilters.maxPrice.toLocaleString()}
            </Typography>
            <Slider
              value={[localFilters.minPrice, localFilters.maxPrice]}
              onChange={(_, newValue) => {
                handleFilterChange('minPrice', newValue[0]);
                handleFilterChange('maxPrice', newValue[1]);
              }}
              valueLabelDisplay="auto"
              min={0}
              max={100000}
              step={1000}
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleReset}
            >
              Reset Filters
            </Button>
            <Button
              variant="contained"
              onClick={handleApplyFilters}
            >
              Apply Filters
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Filters;