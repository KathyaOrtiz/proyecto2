export const validarCampos = (formData, reglas) => {
  for (const campo in reglas) {
    const valor = formData[campo];
    const regla = reglas[campo];

    if (regla.requerido && (!valor || valor.toString().trim() === "")) {
      return `⚠️ El campo "${campo}" es obligatorio.`;
    }
    if (regla.min && valor.length < regla.min) {
      return `⚠️ El campo "${campo}" debe tener al menos ${regla.min} caracteres.`;
    }
    if (regla.numero && (isNaN(valor) || Number(valor) < (regla.minNumero ?? 0))) {
      return `⚠️ El campo "${campo}" debe ser un número válido.`;
    }
     if (regla.fechaNoFutura && new Date(valor) > new Date()) {
      return `⚠️ El campo "${campo}" no puede ser una fecha futura.`;
    }
    if (regla.fechaMayorIgual && formData[regla.fechaMayorIgual] && new Date(valor) < new Date(formData[regla.fechaMayorIgual])) {
      return `⚠️ El campo "${campo}" no puede ser anterior a ${regla.fechaMayorIgual}.`;
    }
  }
  return null; // ✅ sin errores
};
