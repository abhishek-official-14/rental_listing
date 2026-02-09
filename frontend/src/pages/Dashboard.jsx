// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Container,
//   Typography,
//   Grid,
//   Card,
//   CardContent,
//   CardActions,
//   Button,
//   IconButton,
//   Box,
//   Chip,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Tooltip
// } from '@mui/material';
// import {
//   Edit as EditIcon,
//   Delete as DeleteIcon,
//   Add as AddIcon,
//   TrendingUp as TrendingUpIcon,
//   MonetizationOn as MonetizationOnIcon,
//   Apartment as ApartmentIcon,
//   Visibility as VisibilityIcon
// } from '@mui/icons-material';
// import { useProperties } from '../context/PropertyContext';
// import { useAuth } from '../context/AuthContext';

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const { user, isOwner } = useAuth();
//   const { getOwnerProperties, deleteProperty, properties, loading } = useProperties();
//   const [ownerProperties, setOwnerProperties] = useState([]);
//   const [deleteDialog, setDeleteDialog] = useState({ open: false, propertyId: null });
//   const [stats, setStats] = useState({
//     totalProperties: 0,
//     totalValue: 0,
//     averagePrice: 0,
//     byType: {}
//   });

//   useEffect(() => {
//     if (!user || !isOwner()) {
//       navigate('/login');
//       return;
//     }

//     const ownerProps = getOwnerProperties(user.id);
//     setOwnerProperties(ownerProps);

//     // Calculate stats
//     const totalProperties = ownerProps.length;
//     const totalValue = ownerProps.reduce((sum, prop) => sum + prop.rentPrice, 0);
//     const averagePrice = totalProperties > 0 ? totalValue / totalProperties : 0;
    
//     const byType = ownerProps.reduce((acc, prop) => {
//       acc[prop.propertyType] = (acc[prop.propertyType] || 0) + 1;
//       return acc;
//     }, {});

//     setStats({
//       totalProperties,
//       totalValue,
//       averagePrice,
//       byType
//     });
//   }, [user, isOwner, navigate, getOwnerProperties, properties]);

//   const formatPrice = (price) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       maximumFractionDigits: 0
//     }).format(price);
//   };

//   const handleEdit = (propertyId) => {
//     navigate(`/edit-property/${propertyId}`);
//   };

//   const handleDelete = async () => {
//     try {
//       await deleteProperty(deleteDialog.propertyId);
//       setDeleteDialog({ open: false, propertyId: null });
//     } catch (error) {
//       console.error('Error deleting property:', error);
//     }
//   };

//   const handleViewProperty = (propertyId) => {
//     navigate(`/property/${propertyId}`);
//   };

//   if (!isOwner()) {
//     return (
//       <Container sx={{ py: 8 }}>
//         <Alert severity="warning">
//           You need to be a property owner to access the dashboard.
//         </Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
//           Owner Dashboard
//         </Typography>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => navigate('/add-property')}
//           sx={{ bgcolor: 'primary.main' }}
//         >
//           Add New Property
//         </Button>
//       </Box>

//       {/* Stats Cards */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 <ApartmentIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
//                 <Box>
//                   <Typography variant="h4" component="div">
//                     {stats.totalProperties}
//                   </Typography>
//                   <Typography color="text.secondary">Total Properties</Typography>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 <MonetizationOnIcon sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
//                 <Box>
//                   <Typography variant="h4" component="div">
//                     {formatPrice(stats.totalValue)}
//                   </Typography>
//                   <Typography color="text.secondary">Total Monthly Value</Typography>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 <TrendingUpIcon sx={{ fontSize: 40, color: 'info.main', mr: 2 }} />
//                 <Box>
//                   <Typography variant="h4" component="div">
//                     {formatPrice(stats.averagePrice)}
//                   </Typography>
//                   <Typography color="text.secondary">Average Rent</Typography>
//                 </Box>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography variant="h6" gutterBottom>
//                 Properties by Type
//               </Typography>
//               {Object.entries(stats.byType).map(([type, count]) => (
//                 <Box key={type} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography variant="body2">{type}</Typography>
//                   <Chip label={count} size="small" color="primary" />
//                 </Box>
//               ))}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Properties Table */}
//       <Paper sx={{ width: '100%', overflow: 'hidden' }}>
//         <TableContainer sx={{ maxHeight: 600 }}>
//           <Table stickyHeader>
//             <TableHead>
//               <TableRow>
//                 <TableCell>Property</TableCell>
//                 <TableCell>Type</TableCell>
//                 <TableCell>Location</TableCell>
//                 <TableCell>Monthly Rent</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell>Posted Date</TableCell>
//                 <TableCell align="center">Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {loading ? (
//                 <TableRow>
//                   <TableCell colSpan={7} align="center">
//                     <CircularProgress />
//                   </TableCell>
//                 </TableRow>
//               ) : ownerProperties.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={7} align="center">
//                     <Alert severity="info" sx={{ my: 2 }}>
//                       No properties listed yet. Add your first property!
//                     </Alert>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 ownerProperties.map((property) => (
//                   <TableRow key={property.id} hover>
//                     <TableCell>
//                       <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box
//                           component="img"
//                           src={property.images[0]}
//                           alt={property.title}
//                           sx={{ width: 60, height: 60, borderRadius: 1, mr: 2, objectFit: 'cover' }}
//                         />
//                         <Box>
//                           <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
//                             {property.title}
//                           </Typography>
//                           <Typography variant="caption" color="text.secondary">
//                             {property.description.substring(0, 50)}...
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </TableCell>
//                     <TableCell>
//                       <Chip
//                         label={property.propertyType}
//                         size="small"
//                         color="primary"
//                         variant="outlined"
//                       />
//                       {property.propertyType === 'PG' && property.foodOption && (
//                         <Typography variant="caption" display="block" color="text.secondary">
//                           {property.foodOption === 'with_food' ? 'With Food' : 'No Food'}
//                         </Typography>
//                       )}
//                     </TableCell>
//                     <TableCell>{property.location}</TableCell>
//                     <TableCell>
//                       <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'success.main' }}>
//                         {formatPrice(property.rentPrice)}
//                       </Typography>
//                     </TableCell>
//                     <TableCell>
//                       <Chip
//                         label="Active"
//                         color="success"
//                         size="small"
//                         variant="outlined"
//                       />
//                     </TableCell>
//                     <TableCell>{property.postedDate}</TableCell>
//                     <TableCell align="center">
//                       <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
//                         <Tooltip title="View">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleViewProperty(property.id)}
//                             color="info"
//                           >
//                             <VisibilityIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Edit">
//                           <IconButton
//                             size="small"
//                             onClick={() => handleEdit(property.id)}
//                             color="primary"
//                           >
//                             <EditIcon />
//                           </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Delete">
//                           <IconButton
//                             size="small"
//                             onClick={() => setDeleteDialog({ open: true, propertyId: property.id })}
//                             color="error"
//                           >
//                             <DeleteIcon />
//                           </IconButton>
//                         </Tooltip>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Paper>

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialog.open}
//         onClose={() => setDeleteDialog({ open: false, propertyId: null })}
//       >
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent>
//           <Typography>
//             Are you sure you want to delete this property? This action cannot be undone.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialog({ open: false, propertyId: null })}>
//             Cancel
//           </Button>
//           <Button onClick={handleDelete} color="error" variant="contained">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// };

// export default Dashboard;




import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  useMediaQuery,
  Stack,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Edit,
  Delete,
  Add,
  TrendingUp,
  MonetizationOn,
  Apartment,
  Visibility,
  MoreVert,
  Phone,
  Email,
} from '@mui/icons-material';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  const { user, isOwner } = useAuth();
  const { getOwnerProperties, deleteProperty, properties } = useProperties();
  
  const [ownerProperties, setOwnerProperties] = useState([]);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, propertyId: null });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalValue: 0,
    averagePrice: 0,
    byType: {}
  });

  useEffect(() => {
    if (!user || !isOwner()) {
      navigate('/login');
      return;
    }

    const ownerProps = getOwnerProperties(user.id);
    setOwnerProperties(ownerProps);

    // Calculate stats
    const totalProperties = ownerProps.length;
    const totalValue = ownerProps.reduce((sum, prop) => sum + prop.rentPrice, 0);
    const averagePrice = totalProperties > 0 ? totalValue / totalProperties : 0;
    
    const byType = ownerProps.reduce((acc, prop) => {
      acc[prop.propertyType] = (acc[prop.propertyType] || 0) + 1;
      return acc;
    }, {});

    setStats({
      totalProperties,
      totalValue,
      averagePrice,
      byType
    });
  }, [user, isOwner, navigate, getOwnerProperties, properties]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteProperty(deleteDialog.propertyId);
      setDeleteDialog({ open: false, propertyId: null });
    } catch (error) {
      console.error('Error deleting property:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOwner()) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="warning">
          You need to be a property owner to access the dashboard.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
      {/* Header */}
      <Box sx={{ 
        mb: { xs: 3, sm: 4 },
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        gap: 2
      }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
            fontWeight: 700,
          }}
        >
          Owner Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/add-property')}
          size={isMobile ? "medium" : "large"}
        >
          Add New Property
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={1} alignItems="center" textAlign="center">
                <Apartment sx={{ fontSize: { xs: 32, sm: 40 }, color: 'primary.main' }} />
                <Typography variant={isMobile ? "h6" : "h5"}>
                  {stats.totalProperties}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Total Properties
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={6} sm={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={1} alignItems="center" textAlign="center">
                <MonetizationOn sx={{ fontSize: { xs: 32, sm: 40 }, color: 'success.main' }} />
                <Typography variant={isMobile ? "h6" : "h5"}>
                  {formatPrice(stats.totalValue)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Total Monthly Value
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={6} sm={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack spacing={1} alignItems="center" textAlign="center">
                <TrendingUp sx={{ fontSize: { xs: 32, sm: 40 }, color: 'info.main' }} />
                <Typography variant={isMobile ? "h6" : "h5"}>
                  {formatPrice(stats.averagePrice)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Average Rent
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={6} sm={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle2" gutterBottom>
                Properties by Type
              </Typography>
              <Stack spacing={1}>
                {Object.entries(stats.byType).map(([type, count]) => (
                  <Box key={type} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">{type}</Typography>
                    <Chip label={count} size="small" color="primary" />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Properties List */}
      <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Box sx={{ p: { xs: 2, sm: 3 }, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            My Properties ({ownerProperties.length})
          </Typography>
        </Box>

        {ownerProperties.length === 0 ? (
          <Box sx={{ p: { xs: 4, sm: 6 }, textAlign: 'center' }}>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              No properties listed yet
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/add-property')}
              startIcon={<Add />}
            >
              Add Your First Property
            </Button>
          </Box>
        ) : isMobile ? (
          /* Mobile View - Card List */
          <Stack spacing={2} sx={{ p: 2 }}>
            {ownerProperties.map((property) => (
              <Card key={property.id}>
                <CardContent>
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {property.title}
                      </Typography>
                      <Chip
                        label={property.propertyType}
                        size="small"
                        color="primary"
                      />
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary">
                      {property.location}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="h6" color="success.main">
                        {formatPrice(property.rentPrice)}
                      </Typography>
                      <Chip label="Active" color="success" size="small" />
                    </Box>
                    
                    <Stack direction="row" spacing={1} justifyContent="space-between">
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/property/${property.id}`)}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/edit-property/${property.id}`)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteDialog({ open: true, propertyId: property.id })}
                      >
                        <Delete />
                      </IconButton>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        ) : (
          /* Desktop View - Table */
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Property</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Monthly Rent</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ownerProperties.map((property) => (
                  <TableRow key={property.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box
                          component="img"
                          src={property.images[0]}
                          alt={property.title}
                          sx={{ 
                            width: 60, 
                            height: 60, 
                            borderRadius: 1,
                            objectFit: 'cover'
                          }}
                        />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {property.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Posted: {property.postedDate}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={property.propertyType}
                        size="small"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>{property.location}</TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'success.main' }}>
                        {formatPrice(property.rentPrice)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/property/${property.id}`)}
                        >
                          <Visibility />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/edit-property/${property.id}`)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDeleteDialog({ open: true, propertyId: property.id })}
                        >
                          <Delete />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => !loading && setDeleteDialog({ open: false, propertyId: null })}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this property? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setDeleteDialog({ open: false, propertyId: null })}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDelete} 
            color="error" 
            variant="contained"
            disabled={loading}
            startIcon={loading && <CircularProgress size={20} />}
          >
            {loading ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Dashboard;