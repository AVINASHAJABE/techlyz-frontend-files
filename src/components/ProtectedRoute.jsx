// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  let tokenKey;

  switch (role) {
    case "employer":
      tokenKey = "employerToken";
      break;
    case "jobseeker":
      tokenKey = "jobseekertoken";
      break;
    case "admin":
      tokenKey = "adminToken";
      break;
    default:
      tokenKey = null;
  }

  const token = tokenKey && (localStorage.getItem(tokenKey) || sessionStorage.getItem(tokenKey));

  if (!token) {
    // Redirect to appropriate login route if not logged in
    let loginPath = "/";

    if (role === "employer") loginPath = "/employer-login";
    else if (role === "jobseeker") loginPath = "/Jobseeker-login";
    else if (role === "admin") loginPath = "/admin-login";

    return <Navigate to={loginPath} />;
  }

  // Logged in, show child component
  return children;
};

export default ProtectedRoute;
