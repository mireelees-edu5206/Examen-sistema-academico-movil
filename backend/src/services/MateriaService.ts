import { AppDataSource } from "../data-source";
import { Materia } from "../entities/Materia";
import { Asignacion } from "../entities/Asignacion";

// Repositorio de TypeORM para la entidad Materia
const materiaRepo = AppDataSource.getRepository(Materia);

// Servicio con la lógica de negocio para materias
export class MateriaService {
  // Obtener materias paginadas con búsqueda y filtro por nivel
  static async getAll(page: number = 1, limit: number = 20, search?: string, nivel?: string): Promise<{ data: Materia[]; total: number; page: number; totalPages: number }> {
    const qb = materiaRepo.createQueryBuilder("m");
    if (search) {
      qb.andWhere("(m.nombre ILIKE :s OR m.nivel ILIKE :s)", { s: `%${search}%` });
    }
    if (nivel) {
      qb.andWhere("m.nivel = :nivel", { nivel });
    }
    qb.orderBy("m.id", "DESC").skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  // Crear una nueva materia
  static async create(data: Partial<Materia>): Promise<Materia> {
    const materia = materiaRepo.create(data);
    return await materiaRepo.save(materia);
  }

  // Actualizar una materia
  static async update(id: number, data: Partial<Materia>): Promise<Materia | null> {
    const materia = await materiaRepo.findOneBy({ id });
    if (!materia) return null;
    Object.assign(materia, data);
    return await materiaRepo.save(materia);
  }

  // Eliminar una materia (y sus asignaciones relacionadas)
  static async delete(id: number): Promise<boolean> {
    const materia = await materiaRepo.findOneBy({ id });
    if (!materia) return false;
    await AppDataSource.getRepository(Asignacion).delete({ materia: { id } });
    const result = await materiaRepo.delete(id);
    return (result.affected ?? 0) > 0;
  }

  // Filtrar materias por nivel
  static async getByNivel(nivel: string): Promise<Materia[]> {
    return await materiaRepo.findBy({ nivel });
  }
}
