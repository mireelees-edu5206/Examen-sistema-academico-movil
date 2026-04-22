import { Router } from "express";
import { MateriaController } from "../controllers/MateriaController";

const router = Router();

// GET /materias - Listar todas las materias
router.get("/", MateriaController.getAll);

// GET /materias/nivel/:nivel - Filtrar materias por nivel
router.get("/nivel/:nivel", MateriaController.getByNivel);

// POST /materias - Crear una nueva materia
router.post("/", MateriaController.create);

// PUT /materias/:id - Actualizar una materia
router.put("/:id", MateriaController.update);

// DELETE /materias/:id - Eliminar una materia
router.delete("/:id", MateriaController.delete);

export default router;
