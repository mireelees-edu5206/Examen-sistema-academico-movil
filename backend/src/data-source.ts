import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Docente } from "./entities/Docente";
import { Materia } from "./entities/Materia";
import { Asignacion } from "./entities/Asignacion";

// Configuración de conexión a PostgreSQL
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "sistema_academico",
  synchronize: true, // En producción poner false y usar migraciones
  logging: false,
  entities: [Docente, Materia, Asignacion],
});
