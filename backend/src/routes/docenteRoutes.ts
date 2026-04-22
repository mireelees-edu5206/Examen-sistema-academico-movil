import { Router } from "express";
import { DocenteController } from "../controllers/DocenteController";

const router = Router();

// GET /docentes/departamento/count - Contar docentes por departamento
router.get("/departamento/count", DocenteController.countByDepartamento);

// GET /docentes - Listar todos los docentes
router.get("/", DocenteController.getAll);

// GET /docentes/:id - Obtener un docente por id
router.get("/:id", DocenteController.getById);

// POST /docentes - Crear un nuevo docente
router.post("/", DocenteController.create);

// PUT /docentes/:id - Actualizar un docente
router.put("/:id", DocenteController.update);

// DELETE /docentes/:id - Eliminar un docente
router.delete("/:id", DocenteController.delete);

export default router;
