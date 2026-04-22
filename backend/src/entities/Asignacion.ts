import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Docente } from "./Docente";
import { Materia } from "./Materia";

@Entity()
export class Asignacion {
  @PrimaryGeneratedColumn()
  id!: number;

  // Relación ManyToOne: muchas asignaciones pueden pertenecer a un docente
  @ManyToOne(() => Docente, (docente) => docente.asignaciones, { eager: true, onDelete: "CASCADE" })
  docente!: Docente;

  // Relación ManyToOne: muchas asignaciones pueden pertenecer a una materia
  @ManyToOne(() => Materia, (materia) => materia.asignaciones, { eager: true, onDelete: "CASCADE" })
  materia!: Materia;

  @Column()
  periodo!: string;
}
