import { Request, Response } from "express";
import { DocenteService } from "../services/DocenteService";

// Controlador para manejar las peticiones HTTP de docentes
export class DocenteController {
  // GET /docentes?page=1&limit=20&search=texto&departamento=X
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const search = req.query.search as string | undefined;
      const departamento = req.query.departamento as string | undefined;
      const result = await DocenteService.getAll(page, limit, search, departamento);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener docentes" });
    }
  }

  // GET /docentes/:id
  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const docente = await DocenteService.getById(id);
      if (!docente) {
        res.status(404).json({ error: "Docente no encontrado" });
        return;
      }
      res.json(docente);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener docente" });
    }
  }

  // POST /docentes
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { nombre, departamento, email } = req.body;

      // Validaciones básicas
      if (!nombre || !departamento || !email) {
        res.status(400).json({ error: "Todos los campos son obligatorios: nombre, departamento, email" });
        return;
      }

      const docente = await DocenteService.create({ nombre, departamento, email });
      res.status(201).json(docente);
    } catch (error) {
      res.status(500).json({ error: "Error al crear docente" });
    }
  }

  // PUT /docentes/:id
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const docente = await DocenteService.update(id, req.body);
      if (!docente) { res.status(404).json({ error: "Docente no encontrado" }); return; }
      res.json(docente);
    } catch (error) {
      res.status(500).json({ error: "Error al actualizar docente" });
    }
  }

  // DELETE /docentes/:id
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const deleted = await DocenteService.delete(id);
      if (!deleted) { res.status(404).json({ error: "Docente no encontrado" }); return; }
      res.json({ message: "Docente eliminado" });
    } catch (error) {
      res.status(500).json({ error: "Error al eliminar docente" });
    }
  }

  // GET /docentes/departamento/count
  static async countByDepartamento(req: Request, res: Response): Promise<void> {
    try {
      const result = await DocenteService.countByDepartamento();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Error al contar docentes por departamento" });
    }
  }
}
