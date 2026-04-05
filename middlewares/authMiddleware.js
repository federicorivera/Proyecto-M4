import jwt from "jsonwebtoken";

export default (req, res, next) => {
  //Obtenemos el header
  const authHeader = req.headers.authorization;

  //Verificamos si existe y si empieza con "Bearer "
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ msg: "No autorizado, formato de token incorrecto" });
  }

  //Extraemos solo el JWT (quitamos la palabra Bearer y el espacio)
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //Guardamos el contenido del token en req.user
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ msg: "Token inválido o expirado" });
  }
};
