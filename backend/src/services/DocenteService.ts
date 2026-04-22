import { AppDataSource } from "../data-source";
import { Docente } from "../entities/Docente";
import { Asignacion } from "../entities/Asignacion";

// Repositorio de TypeORM para la entidad Docente
const docenteRepo = AppDataSource.getRepository(Docente);

// Servicio con la lógica de negocio para docentes
export class DocenteService {
  // Obtener docentes paginados con búsqueda opcional
  static async getAll(page: number = 1, limit: number = 20, search?: string, departamento?: string): Promise<{ data: Docente[]; total: number; page: number; totalPages: number }> {
    const qb = docenteRepo.createQueryBuilder("d");
    if (search) {
      qb.andWhere("(d.nombre ILIKE :s OR d.email ILIKE :s OR d.departamento ILIKE :s)", { s: `%${search}%` });
    }
    if (departamento) {
      qb.andWhere("d.departamento = :dep", { dep: departamento });
    }
    qb.orderBy("d.id", "DESC").skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  // Obtener un docente por su id
  static async getById(id: number): Promise<Docente | null> {
    return await docenteRepo.findOneBy({ id });
  }

  // Crear un nuevo docente
  static async create(data: Partial<Docente>): Promise<Docente> {
    const docente = docenteRepo.create(data);
    return await docenteRepo.save(docente);
  }

  // Actualizar un docente
  static async update(id: number, data: Partial<Docente>): Promise<Docente | null> {
    const docente = await docenteRepo.findOneBy({ id });
    if (!docente) return null;
    Object.assign(docente, data);
    return await docenteRepo.save(docente);
  }

  // Eliminar un docente (y sus asignaciones relacionadas)
  static async delete(id: number): Promise<boolean> {
    const docente = await docenteRepo.findOneBy({ id });
    if (!docente) return false;
    await AppDataSource.getRepository(Asignacion).delete({ docente: { id } });
    const result = await docenteRepo.delete(id);
    return (result.affected ?? 0) > 0;
  }

  // Contar docentes agrupados por departamento
  static async countByDepartamento(): Promise<{ departamento: string; total: number }[]> {
    const result = await docenteRepo
      .createQueryBuilder("docente")
      .select("docente.departamento", "departamento")
      .addSelect("COUNT(*)", "total")
      .groupBy("docente.departamento")
      .getRawMany();
    return result;
  }
}
