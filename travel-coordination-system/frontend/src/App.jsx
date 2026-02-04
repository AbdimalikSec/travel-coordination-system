import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import GoogleCallback from "./pages/GoogleCallback";

import UserHome from "./pages/UserHome";
import Trips from "./pages/Trips";
import TripDetails from "./pages/TripDetails";

import AdminDashboard from "./pages/AdminDashboard";
import AdminDestinations from "./pages/AdminDestinations";
import AdminUsers from "./pages/AdminUsers";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/auth/google/callback" element={<GoogleCallback />} />

      <Route path="/" element={
        <ProtectedRoute>
          <UserHome />
        </ProtectedRoute>
      } />

      <Route path="/trips" element={
        <ProtectedRoute>
          <Trips />
        </ProtectedRoute>
      } />

      <Route path="/trips/:id" element={
        <ProtectedRoute>
          <TripDetails />
        </ProtectedRoute>
      } />

      <Route path="/admin/dashboard" element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      } />

      <Route path="/admin/destinations" element={
        <ProtectedRoute role="admin">
          <AdminDestinations />
        </ProtectedRoute>
      } />

      <Route path="/admin/users" element={
        <ProtectedRoute role="admin">
          <AdminUsers />
        </ProtectedRoute>
      } />
    </Routes>
  );
}
