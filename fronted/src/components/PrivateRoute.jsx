import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function PrivateRoute({ children, rol }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    // Si 'rol' es un string → compara directo
    // Si 'rol' es un array → revisa si incluye el rol del token
    if (rol) {
      if (Array.isArray(rol)) {
        if (!rol.includes(decoded.rol)) {
          return <Navigate to="/login" replace />;
        }
      } else if (decoded.rol !== rol) {
        return <Navigate to="/login" replace />;
      }
    }

    return children;
  } catch (err) {
    console.error("Error al validar token:", err);
    return <Navigate to="/login" replace />;
  }
}

export default PrivateRoute;
