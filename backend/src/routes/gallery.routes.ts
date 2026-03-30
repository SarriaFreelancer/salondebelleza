import { Router } from "express";
import {
  getGalleryImages,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from "../controllers/gallery.controller";

const router = Router();

router.get("/", getGalleryImages);
router.post("/", createGalleryImage);
router.put("/:id", updateGalleryImage);
router.delete("/:id", deleteGalleryImage);

export default router;
