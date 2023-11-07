const jwt = require('jsonwebtoken');
const secretKey = 'lucia';

/*Middleware para obtener mediante llamdas get desde el cliente (axios) la cookie MyToken y añadirla en las llamadas*/
const authMiddleware = (req, res, next) => {
  const tokenFromHeader = req.headers.authorization; // Intenta obtener el token desde el encabezado

  // Si no hay token en el encabezado, intenta obtenerlo de la cookie
  const tokenFromCookie = req.cookies.myToken; // Asume que la cookie se llama 'myToken'

  // Utiliza el token obtenido (ya sea del encabezado o de la cookie)
  const token = tokenFromHeader || tokenFromCookie;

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

