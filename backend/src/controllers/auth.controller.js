const jwt = require("jsonwebtoken");

const usuarios = [
  { id_usuario: 1, usuario: "admin", contrasena: "1234", rol: "admin" },
  { id_usuario: 2, usuario: "mecanico", contrasena: "5678", rol: "mecanico" },
];

exports.login = (req, res) => {
  const { usuario, contrasena } = req.body;

  const user = usuarios.find(
    (u) => u.usuario === usuario && u.contrasena === contrasena
  );

  if (!user) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }

  // 👇 ahora incluimos id_usuario en el token
  const token = jwt.sign(
    { id_usuario: user.id_usuario, usuario: user.usuario, rol: user.rol },
    process.env.JWT_SECRET || "secretoSuperSeguro",
    { expiresIn: "2h" }
  );

  return res.json({
    token,
    user: {
      id_usuario: user.id_usuario,
      usuario: user.usuario,
      rol: user.rol,
    },
  });
};
