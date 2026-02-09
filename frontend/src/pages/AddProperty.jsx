import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  FormHelperText,
  Alert,
  Grid,
  CircularProgress
} from '@mui/material';
import ImageUploader from '../components/ImageUploader/ImageUploader';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const AddProperty = () => {
  const navigate = useNavigate();
  const { addProperty } = useProperties();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    propertyType: '',
    foodOption: '',
    rentPrice: '',
    city: '',
    area: '',
    address: '',
    description: '',
    contactNumber: '',
    images: []
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.propertyType) newErrors.propertyType = 'Property type is required';
    if (!formData.rentPrice) newErrors.rentPrice = 'Rent price is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.area.trim()) newErrors.area = 'Area is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!/^\d{10}$/.test(formData.contactNumber)) newErrors.contactNumber = 'Valid 10-digit number required';
    
    if (formData.propertyType === 'PG' && !formData.foodOption) {
      newErrors.foodOption = 'Food option is required for PG';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImagesChange = (images) => {
    setFormData(prev => ({ ...prev, images }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const propertyData = {
        ...formData,
        ownerId: user?.id || 'temp_owner',
        ownerName: user?.name || 'Anonymous',
        location: `${formData.city}, ${formData.area}`,
        rentPrice: parseInt(formData.rentPrice)
      };

      await addProperty(propertyData);
      
      setSuccess('Property added successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError('Failed to add property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const propertyTypes = [
    { value: 'Room', label: 'Room' },
    { value: 'Flat', label: 'Flat' },
    { value: 'PG', label: 'PG (Paying Guest)' }
  ];

  const foodOptions = [
    { value: 'with_food', label: 'With Food' },
    { value: 'without_food', label: 'Without Food' }
  ];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Add New Property
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} className="form-container">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Property Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              error={!!errors.title}
              helperText={errors.title}
              placeholder="e.g., Cozy 2BHK Flat in City Center"
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth error={!!errors.propertyType} required>
              <InputLabel>Property Type</InputLabel>
              <Select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                label="Property Type"
              >
                <MenuItem value=""><em>Select Type</em></MenuItem>
                {propertyTypes.map(type => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.propertyType}</FormHelperText>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl 
              fullWidth 
              error={!!errors.foodOption}
              disabled={formData.propertyType !== 'PG'}
            >
              <InputLabel>Food Option</InputLabel>
              <Select
                name="foodOption"
                value={formData.foodOption}
                onChange={handleChange}
                label="Food Option"
              >
                <MenuItem value=""><em>Select Option</em></MenuItem>
                {foodOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>
                {errors.foodOption || (formData.propertyType !== 'PG' && 'Only for PG listings')}
              </FormHelperText>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Rent Price (₹)"
              name="rentPrice"
              type="number"
              value={formData.rentPrice}
              onChange={handleChange}
              error={!!errors.rentPrice}
              helperText={errors.rentPrice}
              InputProps={{
                startAdornment: '₹'
              }}
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Contact Number"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              error={!!errors.contactNumber}
              helperText={errors.contactNumber}
              placeholder="10-digit mobile number"
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              error={!!errors.city}
              helperText={errors.city}
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Area/Locality"
              name="area"
              value={formData.area}
              onChange={handleChange}
              error={!!errors.area}
              helperText={errors.area}
              required
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Full Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              error={!!errors.address}
              helperText={errors.address}
              multiline
              rows={2}
              required
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
              placeholder="Describe your property, amenities, rules, etc."
            />
          </Grid>

          <Grid item xs={12}>
            <ImageUploader onImagesChange={handleImagesChange} />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
              <Button
                type="button"
                variant="outlined"
                onClick={() => navigate('/')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{ bgcolor: 'primary.main', minWidth: 120 }}
              >
                {loading ? <CircularProgress size={24} /> : 'Add Property'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AddProperty;