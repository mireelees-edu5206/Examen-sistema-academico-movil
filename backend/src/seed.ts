import "reflect-metadata";
import "dotenv/config";
import { AppDataSource } from "./data-source";
import { Docente } from "./entities/Docente";
import { Materia } from "./entities/Materia";
import { Asignacion } from "./entities/Asignacion";

// ========== DATOS BASE PARA GENERAR REGISTROS ==========

const nombres = [
  "Carlos", "María", "Juan", "Ana", "Pedro", "Laura", "Miguel", "Sofía",
  "Luis", "Elena", "Jorge", "Carmen", "Roberto", "Patricia", "Fernando",
  "Gabriela", "Ricardo", "Daniela", "Francisco", "Alejandra", "Diego",
  "Valentina", "Andrés", "Camila", "Raúl", "Isabella", "Sergio", "Natalia",
  "Héctor", "Mariana", "Óscar", "Paola", "Arturo", "Fernanda", "Enrique",
  "Lucía", "Gustavo", "Diana", "Alberto", "Adriana", "Manuel", "Claudia",
  "Eduardo", "Verónica", "Rafael", "Mónica", "Javier", "Teresa", "Víctor",
  "Rosa", "Eduardo", "Verónica", "Rafael", "Mónica", "Javier", "Teresa", "Víctor", "Rosa",
  "Alan", "Yamcha", "Bulma", "Goku", "Vegeta", "Piccolo", "Freeza", "Majin Buu",
  "Bruno", "Iván", "Kevin", "Samuel", "Emiliano", "Sebastián", "Mateo",
  "Gael", "Leonardo", "Ángel", "Emmanuel", "Axel", "Fabián", "Cristian",
  "Joel", "Esteban", "Hugo", "Tomás", "Benjamín", "Renata", "Ximena",
  "Regina", "Ariana", "Montserrat", "Abril", "Julieta", "Alexa",
  "Michelle", "Zoe", "Antonella", "Victoria", "Paula", "Daniel",
  "Santiago", "Matías", "Nicolás", "Brayan", "Damián", "Ulises",
  "Gerardo", "Ignacio", "Salvador", "Ramón", "Elías", "Noé",
  "Brenda", "Karla", "Leslie", "Erick", "Saúl", "Omar",
  "Jonathan", "Edu", "Lupita", "Yesenia", "Itzel",
  "Citlali", "Xóchitl", "Marisol", "Rosario", "Estrella",
  "Fátima", "Guadalupe", "Araceli", "Beatriz", "Lorena"
];

const apellidos = [
  "García", "Rodríguez", "Martínez", "López", "González", "Hernández",
  "Pérez", "Sánchez", "Ramírez", "Torres", "Flores", "Rivera", "Gómez",
  "Díaz", "Cruz", "Morales", "Reyes", "Gutiérrez", "Ortiz", "Ramos",
  "Mendoza", "Castillo", "Vargas", "Romero", "Jiménez", "Ruiz", "Álvarez",
  "Medina", "Aguilar", "Herrera", "Castro", "Delgado", "Vega", "Rojas",
  "Guerrero", "Salazar", "Campos", "Fuentes", "Acosta", "Navarro", "Yamcha", "Bulma", "Son Goku",
  "Cervantes", "Pacheco", "Solís", "Valdez", "Soto", "Peña",
  "Escobar", "Mejía", "Aguirre", "León", "Núñez", "Bravo",
  "Mora", "Cárdenas", "Ibarra", "Velasco", "Zamora", "Orozco",
  "Cuevas", "Figueroa", "Gallegos", "Bautista", "Montoya",
  "Arellano", "Beltrán", "Correa", "Esquivel", "Luna",
  "Miranda", "Palacios", "Quintero", "Rosales", "Serrano",
  "Tapia", "Valencia", "Zavala", "Ortega", "Trejo",
  "Padilla", "Castañeda", "Carrillo", "Maldonado",
  "Santana", "Reyna", "Valle", "Olivares",
  "Villalobos", "Zepeda", "Barrera", "Coronado"
];

const departamentos = [
  "Ingeniería de Software", "Ciencias de la Computación", "Matemáticas",
  "Física", "Química", "Biología", "Economía", "Administración",
  "Derecho", "Medicina", "Arquitectura", "Psicología", "Comunicación",
  "Ingeniería Civil", "Ingeniería Industrial", "Electrónica",
  "Sistemas de Información", "Estadística", "Filosofía", "Historia",
  "Ingeniería en IA", "Ciencia de Datos", "Ciberseguridad",
  "Ingeniería Mecatrónica", "Ingeniería Automotriz",
  "Diseño Gráfico", "Artes Digitales", "Cine y Producción",
  "Relaciones Internacionales", "Ciencias Políticas",
  "Negocios Internacionales", "Logística",
  "Turismo", "Gastronomía", "Educación",
  "Pedagogía", "Trabajo Social", "Enfermería",
  "Odontología", "Veterinaria"
];

const materiasBase = [
  "Cálculo", "Álgebra Lineal", "Programación", "Base de Datos",
  "Redes de Computadoras", "Inteligencia Artificial", "Estructuras de Datos",
  "Sistemas Operativos", "Ingeniería de Software", "Compiladores",
  "Física General", "Química Orgánica", "Biología Celular", "Estadística",
  "Economía", "Contabilidad", "Derecho Constitucional", "Anatomía",
  "Diseño Arquitectónico", "Psicología General", "Ética Profesional",
  "Metodología de Investigación", "Matemáticas Discretas", "Electrónica Digital",
  "Circuitos Eléctricos", "Termodinámica", "Mecánica de Fluidos",
  "Resistencia de Materiales", "Control Automático", "Robótica",
  "Machine Learning", "Desarrollo Web", "Desarrollo Móvil", "Cloud Computing",
  "Seguridad Informática", "Big Data", "Internet de las Cosas",
  "Realidad Virtual", "Blockchain", "DevOps",
  "Programación Orientada a Objetos", "Arquitectura de Software",
  "Bases de Datos Avanzadas", "Minería de Datos",
  "Visión por Computadora", "Procesamiento de Lenguaje Natural",
  "Computación Distribuida", "Sistemas Embebidos",
  "Bioinformática", "Nanotecnología",
  "Ingeniería Genética", "Gestión de Proyectos",
  "Finanzas", "Marketing Digital",
  "Derecho Penal", "Derecho Mercantil",
  "Neurociencia", "Farmacología",
  "Geometría Analítica", "Álgebra Abstracta",
  "Topología", "Criptografía",
  "Seguridad en Redes", "Hacking Ético",
  "Testing de Software", "UX/UI Design",
  "Animación Digital", "Producción Multimedia",
  "Edición de Video", "Fotografía Digital",
  "Logística", "Cadena de Suministro",
  "Comercio Internacional", "Administración Estratégica",
  "Innovación Tecnológica", "Emprendimiento",
  "Inteligencia de Negocios", "Análisis Financiero",
  "Auditoría", "Derecho Laboral",
  "Educación Digital", "Didáctica", "Pedagogía",
  "Historia Contemporánea", "Geopolítica",
  "Sociología", "Antropología", "Filosofía Moderna"
];

const niveles = ["Básico", "Intermedio", "Avanzado", "Especialización"];

const periodos = [
  "2023-1", "2023-2", "2024-1", "2024-2", "2025-1", "2025-2", "2026-1",
];

const sufijos = ["I", "II", "III", "IV", "V"];

// ========== FUNCIONES AUXILIARES ==========

function rand(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randNum(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ========== SCRIPT PRINCIPAL ==========

async function seed() {
  console.log("Conectando a la base de datos...");
  await AppDataSource.initialize();
  console.log("Conexión establecida.\n");

  const docenteRepo = AppDataSource.getRepository(Docente);
  const materiaRepo = AppDataSource.getRepository(Materia);
  const asignacionRepo = AppDataSource.getRepository(Asignacion);

  // Limpiar datos existentes
  console.log("Limpiando datos existentes...");
  await asignacionRepo.createQueryBuilder().delete().from(Asignacion).execute();
  await docenteRepo.createQueryBuilder().delete().from(Docente).execute();
  await materiaRepo.createQueryBuilder().delete().from(Materia).execute();

  // ====== 1. INSERTAR 5,000 DOCENTES ======
  const TOTAL_DOCENTES = 5000;
  console.log(`Insertando ${TOTAL_DOCENTES} docentes...`);

  const docentesData: Partial<Docente>[] = [];
  const emailsUsados = new Set<string>();

  for (let i = 0; i < TOTAL_DOCENTES; i++) {
    const nombre = rand(nombres);
    const apellido1 = rand(apellidos);
    const apellido2 = rand(apellidos);
    const nombreCompleto = `${nombre} ${apellido1} ${apellido2}`;
    const depto = rand(departamentos);

    // Email único
    let email = `${nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}.${apellido1.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}${i}@universidad.edu`;
    while (emailsUsados.has(email)) {
      email = `${nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}${randNum(1, 99999)}@universidad.edu`;
    }
    emailsUsados.add(email);

    docentesData.push({ nombre: nombreCompleto, departamento: depto, email });
  }

  // Insertar en lotes de 500
  const BATCH = 500;
  for (let i = 0; i < docentesData.length; i += BATCH) {
    const batch = docentesData.slice(i, i + BATCH);
    await docenteRepo.save(docenteRepo.create(batch));
    if ((i + BATCH) % 2000 === 0 || i + BATCH >= docentesData.length) {
      console.log(`  Docentes: ${Math.min(i + BATCH, docentesData.length)}/${TOTAL_DOCENTES}`);
    }
  }

  // ====== 2. INSERTAR 2,000 MATERIAS ======
  const TOTAL_MATERIAS = 2000;
  console.log(`\nInsertando ${TOTAL_MATERIAS} materias...`);

  const materiasData: Partial<Materia>[] = [];

  for (let i = 0; i < TOTAL_MATERIAS; i++) {
    const baseNombre = rand(materiasBase);
    const sufijo = rand(sufijos);
    const variante = randNum(1, 50);
    const nombre = `${baseNombre} ${sufijo}-${variante}`;
    const horas = randNum(2, 10);
    const nivel = rand(niveles);

    materiasData.push({ nombre, horas, nivel });
  }

  for (let i = 0; i < materiasData.length; i += BATCH) {
    const batch = materiasData.slice(i, i + BATCH);
    await materiaRepo.save(materiaRepo.create(batch));
    if ((i + BATCH) % 1000 === 0 || i + BATCH >= materiasData.length) {
      console.log(`  Materias: ${Math.min(i + BATCH, materiasData.length)}/${TOTAL_MATERIAS}`);
    }
  }

  // Obtener IDs generados
  const docenteIds = (await docenteRepo.find({ select: ["id"] })).map((d) => d.id);
  const materiaIds = (await materiaRepo.find({ select: ["id"] })).map((m) => m.id);

  // ====== 3. INSERTAR 93,000 ASIGNACIONES ======
  const TOTAL_ASIGNACIONES = 93000;
  console.log(`\nInsertando ${TOTAL_ASIGNACIONES} asignaciones...`);

  const asignacionesBatch: Partial<Asignacion>[] = [];
  let insertadas = 0;

  for (let i = 0; i < TOTAL_ASIGNACIONES; i++) {
    const docenteId = docenteIds[Math.floor(Math.random() * docenteIds.length)];
    const materiaId = materiaIds[Math.floor(Math.random() * materiaIds.length)];
    const periodo = rand(periodos);

    asignacionesBatch.push({
      docente: { id: docenteId } as Docente,
      materia: { id: materiaId } as Materia,
      periodo,
    });

    // Insertar cada 1000 registros
    if (asignacionesBatch.length === 1000) {
      await asignacionRepo.save(asignacionRepo.create(asignacionesBatch));
      asignacionesBatch.length = 0;
      insertadas += 1000;
      if (insertadas % 10000 === 0) {
        console.log(`  Asignaciones: ${insertadas}/${TOTAL_ASIGNACIONES}`);
      }
    }
  }

  // Insertar lo que quede
  if (asignacionesBatch.length > 0) {
    await asignacionRepo.save(asignacionRepo.create(asignacionesBatch));
    insertadas += asignacionesBatch.length;
  }

  // ====== RESUMEN ======
  const totalDocentes = await docenteRepo.count();
  const totalMaterias = await materiaRepo.count();
  const totalAsignaciones = await asignacionRepo.count();
  const total = totalDocentes + totalMaterias + totalAsignaciones;

  console.log("\n========== SEED COMPLETADO ==========");
  console.log(`Docentes:      ${totalDocentes.toLocaleString()}`);
  console.log(`Materias:      ${totalMaterias.toLocaleString()}`);
  console.log(`Asignaciones:  ${totalAsignaciones.toLocaleString()}`);
  console.log(`TOTAL:         ${total.toLocaleString()} registros`);
  console.log("======================================\n");

  await AppDataSource.destroy();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Error en el seed:", err);
  process.exit(1);
});
