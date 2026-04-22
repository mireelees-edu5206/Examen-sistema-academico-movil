import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import docenteRoutes from "./routes/docenteRoutes";
import materiaRoutes from "./routes/materiaRoutes";
import asignacionRoutes from "./routes/asignacionRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/docentes", docenteRoutes);
app.use("/materias", materiaRoutes);
app.use("/asignaciones", asignacionRoutes);

// Ruta de prueba
app.get("/", (_req, res) => {
  res.json({ mensaje: "API Sistema Académico funcionando correctamente" });
});

// Inicializar conexión a la base de datos y levantar el servidor
AppDataSource.initialize()
  .then(() => {
    console.log("Conexión a PostgreSQL establecida correctamente");
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error al conectar con la base de datos:", error);
  });
