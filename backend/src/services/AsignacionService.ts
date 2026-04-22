import { AppDataSource } from "../data-source";
import { Asignacion } from "../entities/Asignacion";

// Repositorio de TypeORM para la entidad Asignacion
const asignacionRepo = AppDataSource.getRepository(Asignacion);

// Servicio con la lógica de negocio para asignaciones
export class AsignacionService {
  // Obtener asignaciones paginadas con búsqueda y filtro por periodo
  static async getAll(page: number = 1, limit: number = 20, search?: string, periodo?: string): Promise<{ data: Asignacion[]; total: number; page: number; totalPages: number }> {
    const qb = asignacionRepo.createQueryBuilder("a")
      .leftJoinAndSelect("a.docente", "docente")
      .leftJoinAndSelect("a.materia", "materia");
    if (search) {
      qb.andWhere("(docente.nombre ILIKE :s OR materia.nombre ILIKE :s OR a.periodo ILIKE :s)", { s: `%${search}%` });
    }
    if (periodo) {
      qb.andWhere("a.periodo = :periodo", { periodo });
    }
    qb.orderBy("a.id", "DESC").skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  // Crear una nueva asignación recibiendo docenteId, materiaId y periodo
  static async create(data: {
    docenteId: number;
    materiaId: number;
    periodo: string;
  }): Promise<Asignacion> {
    const asignacion = asignacionRepo.create({
      docente: { id: data.docenteId } as any,
      materia: { id: data.materiaId } as any,
      periodo: data.periodo,
    });
    return await asignacionRepo.save(asignacion);
  }

  // Actualizar una asignación
  static async update(id: number, data: { docenteId?: number; materiaId?: number; periodo?: string }): Promise<Asignacion | null> {
    const asignacion = await asignacionRepo.findOne({ where: { id }, relations: ["docente", "materia"] });
    if (!asignacion) return null;
    if (data.docenteId) asignacion.docente = { id: data.docenteId } as any;
    if (data.materiaId) asignacion.materia = { id: data.materiaId } as any;
    if (data.periodo) asignacion.periodo = data.periodo;
    return await asignacionRepo.save(asignacion);
  }

  // Eliminar una asignación
  static async delete(id: number): Promise<boolean> {
    const result = await asignacionRepo.delete(id);
    return (result.affected ?? 0) > 0;
  }

  // Filtrar asignaciones por periodo
  static async getByPeriodo(periodo: string): Promise<Asignacion[]> {
    return await asignacionRepo.find({
      where: { periodo },
      relations: ["docente", "materia"],
    });
  }
}
