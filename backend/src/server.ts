import app from "./app";
import { env } from "./config/env";
import { sequelize, connectDB } from "./config/database";
import "./models/index";

const startServer = async () => {
  try {
    await connectDB(); // autentica conexión
   
    // Avoid automatic schema alterations which can fail when the DB
    // has reached MySQL limits (e.g. too many keys/indexes).
    // For local development use plain sync() to create missing tables only,
    // and manage structural changes via migrations.
    await sequelize.sync();
    console.log("Base de datos sincronizada (sin alter)");

    app.listen(env.PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
  }
};

startServer();
