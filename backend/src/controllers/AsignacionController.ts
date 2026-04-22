import { Request, Response } from "express";
import { AsignacionService } from "../services/AsignacionService";

// Controlador para manejar las peticiones HTTP de asignaciones
export class AsignacionController {
  // GET /asignaciones?page=1&limit=20&search=texto&periodo=2026-1
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const search = req.query.search as string | undefined;
      const periodo = req.query.periodo as string | undefined;
      const result = await AsignacionService.getAll(page, limit, search, periodo);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener asignaciones" });
    }
  }

  // POST /asignaciones
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { docenteId, materiaId, periodo } = req.body;

      // Validaciones básicas
      if (!docenteId || !materiaId || !periodo) {
        res.status(400).json({ error: "Campos obligatorios: docenteId, materiaId, periodo" });
        return;
      }

      const asignacion = await AsignacionService.create({ docenteId, materiaId, periodo });
      res.status(201).json(asignacion);
    } catch (error) {
      res.status(500).json({ error: "Error al crear asignación" });
    }
  }

  // PUT /asignaciones/:id
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const asignacion = await AsignacionService.update(id, req.body);
      if (!asignacion) { res.status(404).json({ error: "Asignación no encontrada" }); return; }
      res.json(asignacion);
    } catch (error) {
      res.status(500).json({ error: "Error al actualizar asignación" });
    }
  }

  // DELETE /asignaciones/:id
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const deleted = await AsignacionService.delete(id);
      if (!deleted) { res.status(404).json({ error: "Asignación no encontrada" }); return; }
      res.json({ message: "Asignación eliminada" });
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar asignación" });
    }
  }

  // GET /asignaciones/periodo/:periodo
  static async getByPeriodo(req: Request, res: Response): Promise<void> {
    try {
      const { periodo } = req.params;
      const asignaciones = await AsignacionService.getByPeriodo(periodo);
      res.json(asignaciones);
    } catch (error) {
      res.status(500).json({ error: "Error al filtrar asignaciones por periodo" });
    }
  }
}
