// Tipos compartidos entre frontend y backend

export interface Docente {
  id: number;
  nombre: string;
  departamento: string;
  email: string;
}

export interface Materia {
  id: number;
  nombre: string;
  horas: number;
  nivel: string;
}

export interface Asignacion {
  id: number;
  docente: Docente;
  materia: Materia;
  periodo: string;
}
