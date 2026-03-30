import { Request, Response } from "express";
import GalleryImage from "../models/Gallery.model";

// Obtener todas las imágenes
export const getGalleryImages = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const images = await GalleryImage.findAll({
      order: [["id", "ASC"]],
    });
    res.json(images);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Crear imagen
export const createGalleryImage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { src, alt, hint } = req.body;

    const image = await GalleryImage.create({
      src,
      alt,
      hint,
    });

    res.status(201).json(image);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar imagen
export const updateGalleryImage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { src, alt, hint } = req.body;

    const image = await GalleryImage.findByPk(id);

    if (!image) {
      res.status(404).json({ message: "Imagen no encontrada" });
      return;
    }

    await image.update({ src, alt, hint });

    res.json(image);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar imagen
export const deleteGalleryImage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    console.log('Gallery delete requested for id:', id);

    const image = await GalleryImage.findByPk(id);

    if (!image) {
      res.status(404).json({ message: "Imagen no encontrada" });
      return;
    }

    await image.destroy();

    console.log('Gallery image deleted id:', id);

    res.json({ message: "Imagen eliminada correctamente" });
  } catch (error: any) {
    console.error('Error deleting gallery image:', error);
    res.status(500).json({ error: error.message });
  }
};
