import { Sequelize } from "sequelize";
import { env } from "./env";

export const sequelize = new Sequelize(
  env.DB_NAME,
  env.DB_USER,
  env.DB_PASSWORD,
  {
    host: env.DB_HOST,
    port: Number(env.DB_PORT),
    dialect: "mysql",
    logging: false, // cambia a true si quieres ver SQL
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a MySQL exitosa");
    console.log(`Base de datos activa: ${env.DB_NAME}`);
  } catch (error) {
    console.error("Error conectando a la base de datos:", error);
    process.exit(1);
  }
};
