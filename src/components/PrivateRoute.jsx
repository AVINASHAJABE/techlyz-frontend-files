import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const isAuthenticated = () => {
  return !!localStorage.getItem('token') || !!sessionStorage.getItem('token');
};

const PrivateRoute = () => {
  if (!isAuthenticated()) {
    return <Navigate to="/jobseeker-login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
