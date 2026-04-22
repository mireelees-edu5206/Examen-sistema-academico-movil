import { Router } from "express";
import { AsignacionController } from "../controllers/AsignacionController";

const router = Router();

// GET /asignaciones - Listar todas las asignaciones
router.get("/", AsignacionController.getAll);

// GET /asignaciones/periodo/:periodo - Filtrar asignaciones por periodo
router.get("/periodo/:periodo", AsignacionController.getByPeriodo);

// POST /asignaciones - Crear una nueva asignación
router.post("/", AsignacionController.create);

// PUT /asignaciones/:id - Actualizar una asignación
router.put("/:id", AsignacionController.update);

// DELETE /asignaciones/:id - Eliminar una asignación
router.delete("/:id", AsignacionController.delete);

export default router;
