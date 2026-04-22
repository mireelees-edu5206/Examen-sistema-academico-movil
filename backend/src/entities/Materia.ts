import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Asignacion } from "./Asignacion";

@Entity()
export class Materia {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column()
  horas!: number;

  @Column()
  nivel!: string;

  // Una materia puede estar en muchas asignaciones
  @OneToMany(() => Asignacion, (asignacion) => asignacion.materia)
  asignaciones!: Asignacion[];
}
