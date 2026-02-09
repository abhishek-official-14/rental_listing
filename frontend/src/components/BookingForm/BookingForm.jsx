// import React, { useState } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Stack,
//   Alert,
//   Typography,
//   Box,
// } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

// const BookingForm = ({ open, onClose, property, onSubmit }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     moveInDate: null,
//     duration: 12,
//     message: '',
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       await onSubmit({
//         ...formData,
//         propertyId: property.id,
//         propertyTitle: property.title,
//         propertyPrice: property.rentPrice,
//       });
//       onClose();
//     } catch (err) {
//       setError(err.message || 'Failed to submit enquiry');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
//       <DialogTitle>Request Viewing / Booking</DialogTitle>
//       <DialogContent>
//         <Stack spacing={3} sx={{ mt: 2 }}>
//           {property && (
//             <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
//               <Typography variant="subtitle1" fontWeight={600}>
//                 {property.title}
//               </Typography>
//               <Typography variant="body2" color="text.secondary">
//                 {property.location}
//               </Typography>
//               <Typography variant="body2" color="success.main" fontWeight={600}>
//                 ₹{property.rentPrice}/month
//               </Typography>
//             </Box>
//           )}

//           {error && <Alert severity="error">{error}</Alert>}

//           <TextField
//             label="Full Name"
//             required
//             value={formData.name}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           />

//           <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//             <TextField
//               label="Email"
//               type="email"
//               required
//               fullWidth
//               value={formData.email}
//               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//             />
//             <TextField
//               label="Phone Number"
//               required
//               fullWidth
//               value={formData.phone}
//               onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//             />
//           </Stack>

//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DatePicker
//               label="Preferred Move-in Date"
//               value={formData.moveInDate}
//               onChange={(date) => setFormData({ ...formData, moveInDate: date })}
//               renderInput={(params) => <TextField {...params} />}
//             />
//           </LocalizationProvider>

//           <TextField
//             label="Duration (months)"
//             type="number"
//             value={formData.duration}
//             onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
//             InputProps={{ inputProps: { min: 1, max: 36 } }}
//           />

//           <TextField
//             label="Message to Owner"
//             multiline
//             rows={4}
//             value={formData.message}
//             onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//             placeholder="Tell the owner about yourself and your requirements..."
//           />
//         </Stack>
//       </DialogContent>
//       <DialogActions sx={{ p: 3, pt: 0 }}>
//         <Button onClick={onClose}>Cancel</Button>
//         <Button
//           variant="contained"
//           onClick={handleSubmit}
//           disabled={loading}
//         >
//           {loading ? 'Submitting...' : 'Send Enquiry'}
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export {BookingForm}








import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Alert,
  Typography,
  Box,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

const BookingForm = ({
  open = false,
  onClose = () => {},
  property,
  onSubmit = async () => {},
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    moveInDate: null,
    duration: 12,
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await onSubmit({
        ...formData,
        propertyId: property?.id,
        propertyTitle: property?.title,
        propertyPrice: property?.rentPrice,
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to submit enquiry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Request Viewing / Booking</DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ mt: 2 }}>
          {property && (
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography fontWeight={600}>{property.title}</Typography>
              <Typography variant="body2">{property.location}</Typography>
              <Typography color="success.main" fontWeight={600}>
                ₹{property.rentPrice}/month
              </Typography>
            </Box>
          )}

          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Full Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Email"
              type="email"
              required
              fullWidth
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <TextField
              label="Phone"
              required
              fullWidth
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </Stack>

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Preferred Move-in Date"
              value={formData.moveInDate}
              onChange={(date) =>
                setFormData({ ...formData, moveInDate: date })
              }
              renderInput={(params) => <TextField {...params} />}
            />
          </LocalizationProvider>

          <TextField
            label="Duration (months)"
            type="number"
            value={formData.duration}
            onChange={(e) =>
              setFormData({ ...formData, duration: e.target.value })
            }
            inputProps={{ min: 1, max: 36 }}
          />

          <TextField
            label="Message to Owner"
            multiline
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Send Enquiry'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export { BookingForm };
