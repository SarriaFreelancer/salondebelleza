import { Router } from "express";
import * as stylistController from "../controllers/stylist.controller";

const router = Router();

router.get("/", stylistController.getStylists);
router.post("/", stylistController.createStylist);
router.put("/:id", stylistController.updateStylist);
router.delete("/:id", stylistController.deleteStylist);

export default router;