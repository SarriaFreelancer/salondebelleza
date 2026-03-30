import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model";
import Customer from "../models/Customer.model";
import { AuthRequest } from "../middlewares/auth.middleware";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

/* ================= REGISTER CLIENT ================= */
export const registerClient = async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "El email ya está registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      role: "CLIENT",
    });

    const customer = await Customer.create({
      userId: user.id,
      firstName,
      lastName,
      phone,
    });

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      customer,
    });
  } catch (error) {
    res.status(500).json({ message: "Error en el registro" });
  }
};

/* ================= LOGIN ================= */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email },
      include: [Customer],
    });

    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      customer: user.Customer || null,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
};

/* ================= ME ================= */
export const me = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const user = await User.findByPk(userId, {
      include: [Customer],
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({
      id: user.id,
      email: user.email,
      role: user.role,
      customer: user.Customer || null,
    });
  } catch {
    res.status(500).json({ message: "Error al obtener usuario" });
  }
};


export const updateMe = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { firstName, lastName, phone } = req.body;

    const user = await User.findByPk(userId, {
      include: [Customer],
    });

    if (!user || !user.Customer) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    await user.Customer.update({
      firstName,
      lastName,
      phone,
    });

    res.json({
      message: "Perfil actualizado correctamente",
      customer: user.Customer,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error actualizando perfil" });
  }
};
