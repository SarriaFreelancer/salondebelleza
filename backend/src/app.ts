import express from "express";
import cors from "cors";

import serviceRoutes from "./routes/service.routes";
import stylistRoutes from "./routes/stylist.routes";
import galleryRoutes from "./routes/gallery.routes";
import adminRoutes from "./routes/admin.routes";
import authRoutes from "./routes/auth.routes";
import appointmentRoutes from './routes/appointment.routes';

const app = express();

/* ========================
   Middlewares globales
======================== */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ========================
   Ruta de prueba
======================== */
app.get("/", (_req, res) => {
  res.json({ message: "API Salon funcionando" });
});

/* ========================
   Rutas de la API
======================== */
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/stylists", stylistRoutes);
app.use("/api/gallery", galleryRoutes);
app.use('/api/appointments', appointmentRoutes);
// Rutas administrativas (estadísticas, panel de admin)
app.use('/api/admin', adminRoutes);
app.use('/api/dashboard', adminRoutes); // Ruta alternativa para dashboard

/* ========================
   Manejo de errores básico
======================== */
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  res.status(500).json({
    message: "Error interno del servidor",
  });
});

export default app;
