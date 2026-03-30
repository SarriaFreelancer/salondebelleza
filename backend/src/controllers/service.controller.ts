import { RequestHandler } from "express";
import Service from "../models/Service.model";

// Obtener todos los servicios
export const getServices: RequestHandler = async (_req, res) => {
  const services = await Service.findAll();
  res.json(services);
};

// Crear nuevo servicio
export const createService: RequestHandler = async (req, res) => {
  const { name, duration, description, price } = req.body;
  const newService = await Service.create({ name, duration, description, price });
  res.status(201).json(newService);
};

// Actualizar servicio
export const updateService: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const service = await Service.findByPk(id);

  if (!service) {
    res.status(404).json({ message: "Servicio no encontrado" });
    return;
  }

  await service.update(req.body);
  res.json(service);
};


//Elininar servicio
export const deleteService: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const service = await Service.findByPk(id);

  if (!service) {
    res.status(404).json({ message: "Servicio no encontrado" });
    return;
  }

  await service.destroy();
  res.json({ message: "Servicio eliminado correctamente" });
};
