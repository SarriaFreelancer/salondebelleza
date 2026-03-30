import { Router } from "express";
import { login, registerClient, me, updateMe } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/login", login);
router.post("/register", registerClient);
router.get("/me", authMiddleware, me);
router.patch('/me', authMiddleware, updateMe);

export default router;
