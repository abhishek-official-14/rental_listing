// import React, { useState } from 'react';
// import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
// import { Box, Paper, Typography } from '@mui/material';

// // Fix for default icons in React Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
//   iconUrl: require('leaflet/dist/images/marker-icon.png'),
//   shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
// });

// const LocationMarker = ({ position, onChange }) => {
//   const map = useMapEvents({
//     click(e) {
//       onChange(e.latlng);
//       map.flyTo(e.latlng, map.getZoom());
//     },
//   });

//   return position === null ? null : (
//     <Marker position={position}>
//       <Popup>Property Location</Popup>
//     </Marker>
//   );
// };

// const PropertyMap = ({ initialPosition = [19.0760, 72.8777], onLocationChange }) => {
//   const [position, setPosition] = useState(initialPosition);

//   const handleLocationChange = (latlng) => {
//     setPosition([latlng.lat, latlng.lng]);
//     onLocationChange?.(latlng);
//   };

//   return (
//     <Paper sx={{ height: 400, borderRadius: 2, overflow: 'hidden' }}>
//       <MapContainer
//         center={position}
//         zoom={13}
//         style={{ height: '100%', width: '100%' }}
//         scrollWheelZoom={false}
//       >
//         <TileLayer
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />
//         <LocationMarker position={position} onChange={handleLocationChange} />
//       </MapContainer>
//       <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
//         <Typography variant="body2" color="text.secondary">
//           Click on the map to select property location
//         </Typography>
//         <Typography variant="caption">
//           Latitude: {position[0].toFixed(4)}, Longitude: {position[1].toFixed(4)}
//         </Typography>
//       </Box>
//     </Paper>
//   );
// };

// export default PropertyMap;



// import React, { useState } from 'react';
// import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// import L from 'leaflet';
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });


// const LocationMarker = ({ position, onChange }) => {
//   useMapEvents({
//     click(e) {
//       onChange(e.latlng);
//     },
//   });

//   return (
//     <Marker position={position}>
//       <Popup>Property Location</Popup>
//     </Marker>
//   );
// };

// const PropertyMap = ({
//   initialPosition = [19.076, 72.8777], // Mumbai default
//   onLocationChange = () => {},
// }) => {
//   const [position, setPosition] = useState(initialPosition);

//   const handleLocationChange = (latlng) => {
//     const coords = [latlng.lat, latlng.lng];
//     setPosition(coords);
//     onLocationChange(latlng);
//   };

//   return (
//     <Paper sx={{ height: 400, borderRadius: 2, overflow: 'hidden' }}>
//       <MapContainer
//         center={position}
//         zoom={13}
//         style={{ height: '100%', width: '100%' }}
//         scrollWheelZoom={false}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />
//         <LocationMarker position={position} onChange={handleLocationChange} />
//       </MapContainer>

//       <Box sx={{ p: 2 }}>
//         <Typography variant="body2" color="text.secondary">
//           Click on the map to select property location
//         </Typography>
//         <Typography variant="caption">
//           Lat: {position[0].toFixed(4)}, Lng: {position[1].toFixed(4)}
//         </Typography>
//       </Box>
//     </Paper>
//   );
// };

// export default PropertyMap;



import React, { useState, useEffect, useCallback } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap
} from 'react-leaflet';
import {
  Paper,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Stack,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  MyLocation as MyLocationIcon,
  GpsFixed as GpsFixedIcon,
  LocationOn as LocationOnIcon,
  Warning as WarningIcon
} from '@mui/icons-material';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom location icon
const createLocationIcon = () => {
  return L.divIcon({
    html: `<div style="
      width: 24px;
      height: 24px;
      background: #1976d2;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        width: 8px;
        height: 8px;
        background: white;
        border-radius: 50%;
      "></div>
    </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    className: 'user-location-marker'
  });
};

// Custom property marker icon
const createPropertyIcon = () => {
  return L.divIcon({
    html: `<div style="
      width: 32px;
      height: 32px;
      background: #2E7D32;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translate(-50%, -50%);
    ">
      <div style="
        color: white;
        font-size: 12px;
        font-weight: bold;
      ">📍</div>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
    className: 'property-marker'
  });
};

// Component to handle map click events
const LocationMarker = ({ position, onChange, isUserLocation = false }) => {
  const map = useMap();
  
  // Center map on position change
  useEffect(() => {
    if (position && !isUserLocation) {
      map.setView(position, 15);
    }
  }, [position, map, isUserLocation]);

  useMapEvents({
    click(e) {
      if (!isUserLocation) {
        onChange(e.latlng);
      }
    },
  });

  if (!position) return null;

  return (
    <Marker 
      position={position} 
      icon={isUserLocation ? createLocationIcon() : createPropertyIcon()}
    >
      <Popup>
        {isUserLocation ? 'Your Location' : 'Property Location'}
      </Popup>
    </Marker>
  );
};

// Component to handle geolocation
const GeolocationControl = ({ onLocationFound, onError }) => {
  const [loading, setLoading] = useState(false);
  const map = useMap();

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      onError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const coords = [latitude, longitude];
        
        // Fly to location
        map.flyTo(coords, 15, {
          duration: 1.5
        });
        
        onLocationFound({ lat: latitude, lng: longitude });
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            onError('Please allow location access to use this feature');
            break;
          case error.POSITION_UNAVAILABLE:
            onError('Location information is unavailable');
            break;
          case error.TIMEOUT:
            onError('Location request timed out');
            break;
          default:
            onError('An unknown error occurred');
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }, [map, onLocationFound, onError]);

  return (
    <div className="leaflet-top leaflet-right">
      <div className="leaflet-control leaflet-bar">
        <Tooltip title="Use my current location">
          <IconButton
            onClick={getCurrentLocation}
            disabled={loading}
            sx={{
              bgcolor: 'white',
              '&:hover': { bgcolor: '#f5f5f5' },
              width: 40,
              height: 40,
              borderRadius: 1,
              m: 0.5
            }}
          >
            {loading ? (
              <CircularProgress size={20} />
            ) : (
              <MyLocationIcon color="primary" />
            )}
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
};

const PropertyMap = ({
  initialPosition = null,
  onLocationChange = () => {},
  showUserLocation = true,
}) => {
  const [position, setPosition] = useState(initialPosition);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(!initialPosition);
  const [error, setError] = useState('');
  const [mapReady, setMapReady] = useState(false);

  // Get user's current location on component mount
  useEffect(() => {
    if (!initialPosition && navigator.geolocation) {
      setLoading(true);
      
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setUserLocation([latitude, longitude]);
          setPosition([latitude, longitude]); // Use user location as initial position
          setLoading(false);
          setError('');
        },
        (err) => {
          setLoading(false);
          setError('Unable to get your location. Please select a location on the map.');
          // Fallback to a sensible default (India center)
          const indiaCenter = [20.5937, 78.9629];
          setPosition(indiaCenter);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    } else if (initialPosition) {
      setPosition(initialPosition);
      setLoading(false);
    }
  }, [initialPosition]);

  const handleLocationChange = useCallback((latlng) => {
    const coords = [latlng.lat, latlng.lng];
    setPosition(coords);
    onLocationChange(latlng);
  }, [onLocationChange]);

  const handleUserLocationFound = useCallback((latlng) => {
    const coords = [latlng.lat, latlng.lng];
    setUserLocation(coords);
    setPosition(coords);
    setError('');
  }, []);

  const handleGeolocationError = useCallback((message) => {
    setError(message);
  }, []);

  const handleMapReady = useCallback(() => {
    setMapReady(true);
  }, []);

  // Show loading state
  if (loading) {
    return (
      <Paper sx={{ 
        height: 400, 
        borderRadius: 2, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        bgcolor: 'background.default'
      }}>
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={40} />
          <Typography variant="body2" color="text.secondary">
            Getting your location...
          </Typography>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper sx={{ height: 400, borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
      {error && (
        <Alert 
          severity="warning" 
          sx={{ 
            position: 'absolute', 
            top: 10, 
            left: 10, 
            right: 10, 
            zIndex: 1000,
            borderRadius: 1
          }}
          onClose={() => setError('')}
        >
          {error}
        </Alert>
      )}

      <MapContainer
        center={position || [20.5937, 78.9629]} // India center as fallback
        zoom={position ? 13 : 5}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        whenReady={handleMapReady}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Property Location Marker */}
        {position && (
          <LocationMarker 
            position={position} 
            onChange={handleLocationChange}
          />
        )}
        
        {/* User Location Marker */}
        {userLocation && showUserLocation && (
          <LocationMarker 
            position={userLocation} 
            onChange={handleLocationChange}
            isUserLocation={true}
          />
        )}
        
        {/* Geolocation Control */}
        {mapReady && (
          <GeolocationControl 
            onLocationFound={handleUserLocationFound}
            onError={handleGeolocationError}
          />
        )}
      </MapContainer>

      <Box sx={{ 
        p: 2, 
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Stack spacing={1}>
          <Typography variant="body2" color="text.secondary">
            <LocationOnIcon fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
            Click on the map to select property location
          </Typography>
          
          <Stack direction="row" spacing={3}>
            {position && (
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Property Location:
                </Typography>
                <Typography variant="caption" fontWeight="medium">
                  Lat: {position[0].toFixed(6)}, Lng: {position[1].toFixed(6)}
                </Typography>
              </Box>
            )}
            
            {userLocation && (
              <Box>
                <Typography variant="caption" color="text.secondary" display="block">
                  Your Location:
                </Typography>
                <Typography variant="caption" fontWeight="medium">
                  Lat: {userLocation[0].toFixed(6)}, Lng: {userLocation[1].toFixed(6)}
                </Typography>
              </Box>
            )}
          </Stack>
          
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<GpsFixedIcon />}
              onClick={() => {
                if (navigator.geolocation) {
                  navigator.geolocation.getCurrentPosition(
                    (pos) => {
                      const { latitude, longitude } = pos.coords;
                      setUserLocation([latitude, longitude]);
                      setPosition([latitude, longitude]);
                    },
                    () => setError('Unable to get current location')
                  );
                }
              }}
            >
              Use Current Location
            </Button>
            
            <Button
              variant="text"
              size="small"
              onClick={() => {
                // Reset to user location or India center
                const newPosition = userLocation || [20.5937, 78.9629];
                setPosition(newPosition);
              }}
            >
              Reset View
            </Button>
          </Box>
        </Stack>
      </Box>

      <style jsx global>{`
        .leaflet-control {
          margin: 10px;
        }
        
        .leaflet-control .MuiIconButton-root {
          box-shadow: 0 1px 5px rgba(0,0,0,0.4);
        }
        
        .user-location-marker {
          animation: pulse 2s infinite;
        }
        
        .property-marker {
          cursor: pointer;
          transition: transform 0.2s;
        }
        
        .property-marker:hover {
          transform: scale(1.1);
        }
        
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .leaflet-popup-content {
          margin: 12px;
          font-family: 'Roboto', sans-serif;
        }
        
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
        }
      `}</style>
    </Paper>
  );
};

export default PropertyMap;