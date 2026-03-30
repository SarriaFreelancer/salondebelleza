import { RequestHandler } from "express";
import Stylist from "../models/Stylist.model";

// Obtener todos los estilistas
export const getStylists: RequestHandler = async (_req, res) => {
  const stylists = await Stylist.findAll();
  res.json(stylists);
};

// Crear nuevo estilista
export const createStylist: RequestHandler = async (req, res) => {
  const { name, description, photoUrl } = req.body;
  const newStylist = await Stylist.create({ name, description, photoUrl });
  res.status(201).json(newStylist);
}

// Actualizar estilista
export const updateStylist: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const stylist = await Stylist.findByPk(id);

    if (!stylist) {
    res.status(404).json({ message: "Estilista no encontrado" });
    return;
  }

    await stylist.update(req.body);
    res.json(stylist);
};

// Eliminar estilista
export const deleteStylist: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const stylist = await Stylist.findByPk(id);

    if (!stylist) {
    res.status(404).json({ message: "Estilista no encontrado" });
    return;
  }

    await stylist.destroy();
    res.json({ message: "Estilista eliminado correctamente" });
};

