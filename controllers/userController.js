import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTRO
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Hash de contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const userResponse = user.toJSON();
    delete userResponse.password;

    res.status(201).json(userResponse);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al registrar el usuario", error: error.message });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

    // Validar contraseña
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ msg: "Contraseña incorrecta" });

    // Generar token
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al iniciar sesión", error: error.message });
  }
};

// VER PERFIL
const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
    });

    if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener el perfil", error: error.message });
  }
};

// ACTUALIZAR
const updateUser = async (req, res, next) => {
  try {
    const { password, ...restOfData } = req.body;
    const user = await User.findByPk(req.user.id);

    if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      await user.update({ ...restOfData, password: hashedPassword });
    } else {
      await user.update(restOfData);
    }

    const updatedUser = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
    });

    res.json({ msg: "Usuario actualizado con éxito", user: updatedUser });
  } catch (error) {
    next(error);
  }
};

// ELIMINAR
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

    await user.destroy();
    res.json({ msg: "Usuario eliminado con éxito" });
  } catch (error) {
    next(error);
  }
};

export default {
  register,
  login,
  getProfile,
  updateUser,
  deleteUser,
};
