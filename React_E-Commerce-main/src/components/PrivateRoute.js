import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, requiredRole }) => {
  let user;
  try {
    user = JSON.parse(sessionStorage.getItem("user"));
  } catch (error) {
    user = null; 
  }

  if (!user || !user.token) {
    sessionStorage.removeItem("user");  
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/home" replace />; 
  }

  return children;
};

export default PrivateRoute;
