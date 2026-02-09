// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { AuthProvider } from './context/AuthContext';
// import { PropertyProvider } from './context/PropertyContext';
// import theme from './theme';
// import Navbar from './components/Navbar/Navbar';
// import Home from './pages/Home';
// import AddProperty from './pages/AddProperty';
// import PropertyDetails from './pages/PropertyDetails';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import './styles/global.css';

// import {BookingForm} from './components/BookingForm/BookingForm';

// const PrivateRoute = ({ children }) => {
//   const user = JSON.parse(localStorage.getItem('rental_user'));
//   return user ? children : <Navigate to="/login" />;
// };

// const OwnerRoute = ({ children }) => {
//   const user = JSON.parse(localStorage.getItem('rental_user'));
//   return user?.role === 'owner' ? children : <Navigate to="/" />;
// };

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <AuthProvider>
//         <PropertyProvider>
//           <BookingForm></BookingForm>
//           <Router>
//             <Navbar />
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/property/:id" element={<PropertyDetails />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route
//                 path="/add-property"
//                 element={
//                   <OwnerRoute>
//                     <AddProperty />
//                   </OwnerRoute>
//                 }
//               />
//               <Route
//                 path="/dashboard"
//                 element={
//                   <PrivateRoute>
//                     <Dashboard />
//                   </PrivateRoute>
//                 }
//               />
//               <Route path="*" element={<Navigate to="/" />} />
//             </Routes>
//           </Router>
//         </PropertyProvider>
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;

import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { AuthProvider } from "./context/AuthContext";
import { PropertyProvider } from "./context/PropertyContext";

import theme from "./theme";
import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home";
import AddProperty from "./pages/AddProperty";
import PropertyDetails from "./pages/PropertyDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import PropertyMap from "./components/PropertyMap/PropertyMap";

import { BookingForm } from "./components/BookingForm/BookingForm";
import "./styles/global.css";

const PrivateRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("rental_user"));
  return user ? children : <Navigate to="/login" />;
};

const OwnerRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("rental_user"));
  return user?.role === "owner" ? children : <Navigate to="/" />;
};

function App() {
  const [openBooking, setOpenBooking] = useState(false);

  const demoProperty = {
    id: 1,
    title: "2 BHK Fully Furnished Flat",
    location: "Delhi",
    rentPrice: 18000,
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AuthProvider>
        <PropertyProvider>
          {/* TEMP BUTTON – sirf dekhne ke liye */}
          <button style={{ margin: 20 }} onClick={() => setOpenBooking(true)}>
            Open Booking Form (Test)
          </button>

          <BookingForm
            open={openBooking}
            onClose={() => setOpenBooking(false)}
            property={demoProperty}
            onSubmit={() => Promise.resolve()}
          />
          <PropertyMap
            onLocationChange={(loc) => console.log("Selected location:", loc)}
          />

          <Router>
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/add-property"
                element={
                  <OwnerRoute>
                    <AddProperty />
                  </OwnerRoute>
                }
              />

              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Router>
        </PropertyProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
