import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Asignacion } from "./Asignacion";

@Entity()
export class Docente {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column()
  departamento!: string;

  @Column()
  email!: string;

  // Un docente puede tener muchas asignaciones
  @OneToMany(() => Asignacion, (asignacion) => asignacion.docente)
  asignaciones!: Asignacion[];
}
