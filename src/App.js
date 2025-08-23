import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AuthProvider from "./context/AuthContext";
import PrivateRoute from "./components/RouteGuards/PrivateRoute";
import Landing_Page from "./components/Landing_Page/Landing_Page";
import Login from "./components/Login/Login";
import Sign_Up from "./components/Sign_Up/Sign_Up";
import Appointment from "./components/Appointment/Appointment";
import Profile from "./components/Profile/Profile";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing_Page />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Sign_Up />} />

          <Route
            path="/appointments"
            element={
              <PrivateRoute>
                <Appointment />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
