import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const baseConfig = {
  background: "#2b2b2b",
  color: "#fff",
  width: "380px",
  heightAuto: false,
  scrollbarPadding: false,
  confirmButtonColor: "#e63946",
  customClass: {
    popup: "my-swal-popup",
    title: "my-swal-title",
    confirmButton: "my-swal-button"
  }
};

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
