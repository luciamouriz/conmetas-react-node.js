const jwt = require('jsonwebtoken');
const secretKey = 'lucia';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization // Intenta obtener el token desde el encabezado
  console.log(token)

  if (!token) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded; // Almacena el usuario decodificado en la solicitud
    next(); // Continuar con la solicitud si el token es válido
  } catch (error) {
    res.status(401).json({ message: 'Token no válido' });
  }
};

module.exports = authMiddleware;