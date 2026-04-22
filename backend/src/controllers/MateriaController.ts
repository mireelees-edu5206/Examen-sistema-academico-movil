import { Request, Response } from "express";
import { MateriaService } from "../services/MateriaService";

// Controlador para manejar las peticiones HTTP de materias
export class MateriaController {
  // GET /materias?page=1&limit=20&search=texto&nivel=Básico
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const search = req.query.search as string | undefined;
      const nivel = req.query.nivel as string | undefined;
      const result = await MateriaService.getAll(page, limit, search, nivel);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener materias" });
    }
  }

  // POST /materias
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { nombre, horas, nivel } = req.body;

      // Validaciones básicas
      if (!nombre || !horas || !nivel) {
        res.status(400).json({ error: "Todos los campos son obligatorios: nombre, horas, nivel" });
        return;
      }

      const materia = await MateriaService.create({ nombre, horas, nivel });
      res.status(201).json(materia);
    } catch (error) {
      res.status(500).json({ error: "Error al crear materia" });
    }
  }

  // PUT /materias/:id
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const materia = await MateriaService.update(id, req.body);
      if (!materia) { res.status(404).json({ error: "Materia no encontrada" }); return; }
      res.json(materia);
    } catch (error) {
      res.status(500).json({ error: "Error al actualizar materia" });
    }
  }

  // DELETE /materias/:id
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const deleted = await MateriaService.delete(id);
      if (!deleted) { res.status(404).json({ error: "Materia no encontrada" }); return; }
      res.json({ message: "Materia eliminada" });
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar materia" });
    }
  }

  // GET /materias/nivel/:nivel
  static async getByNivel(req: Request, res: Response): Promise<void> {
    try {
      const { nivel } = req.params;
      const materias = await MateriaService.getByNivel(nivel);
      res.json(materias);
    } catch (error) {
      res.status(500).json({ error: "Error al filtrar materias por nivel" });
    }
  }
}
