import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
const ProtectedRoute = () => {
  const token = localStorage.getItem('userToken');
  const isLoggedIn = !!token;
  if (isLoggedIn) {
    return <Outlet />;
  }
  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;