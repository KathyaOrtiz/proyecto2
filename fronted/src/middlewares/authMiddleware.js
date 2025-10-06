// src/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";

export function requireAuth(roles = []) {
  return (req, res, next) => {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

    if (!token) return res.status(401).json({ message: "Sin token" });

    try {
      const payload = jwt.verify(
        token,
        process.env.JWT_SECRET || "secretoSuperSeguro"
      );

      if (roles.length && !roles.includes(payload.rol)) {
        return res.status(403).json({ message: "No autorizado" });
      }

      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: "Token inválido" });
    }
  };
}
