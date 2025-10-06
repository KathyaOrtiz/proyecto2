import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

// Config base para todas las alertas
const baseConfig = {
  background: "#2b2b2b",     // fondo oscuro
  color: "#fff",             // texto blanco
  width: "380px",            // tamaño compacto
  heightAuto: false,         // evita que mueva el body
  scrollbarPadding: false,   // evita saltos en el scroll
  confirmButtonColor: "#e63946", // botón rojo
  customClass: {
    popup: "my-swal-popup",
    title: "my-swal-title",
    confirmButton: "my-swal-button"
  }
};

// Helpers para distintos tipos de alerta
export const showError = (title, text) =>
  Swal.fire({
    ...baseConfig,
    icon: "error",
    title,
    text
  });

export const showSuccess = (title, text) =>
  Swal.fire({
    ...baseConfig,
    icon: "success",
    title,
    text,
    showConfirmButton: false,
    timer: 1500
  });

export const showWarning = (title, text) =>
  Swal.fire({
    ...baseConfig,
    icon: "warning",
    title,
    text
  });

export const showInfo = (title, text) =>
  Swal.fire({
    ...baseConfig,
    icon: "info",
    title,
    text
  });

// Confirmación con botones
export const showConfirm = (title, text) =>
  Swal.fire({
    ...baseConfig,
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: "Sí",
    cancelButtonText: "Cancelar"
  });
