import axios from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";
import { Docente, Materia, Asignacion } from "../types";

function getApiUrl(): string {
  // Auto-detect the dev server IP from Expo
  const host =
    Constants.expoConfig?.hostUri?.split(":")[0] ??
    (Constants as any).manifest?.debuggerHost?.split(":")[0] ??
    "localhost";

  // Android emulator uses 10.0.2.2 to reach host machine
  if (Platform.OS === "android" && host === "localhost") {
    return "http://10.0.2.2:3000";
  }
  return `http://${host}:3000`;
}

const API_URL = getApiUrl();

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Tipo genérico de respuesta paginada
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

// ========== DOCENTES ==========

export const getDocentes = async (page = 1, limit = 20, search?: string, departamento?: string): Promise<PaginatedResponse<Docente>> => {
  let url = `/docentes?page=${page}&limit=${limit}`;
  if (search) url += `&search=${encodeURIComponent(search)}`;
  if (departamento) url += `&departamento=${encodeURIComponent(departamento)}`;
  const response = await api.get(url);
  return response.data;
};

export const getAllDocentes = async (): Promise<Docente[]> => {
  const response = await api.get("/docentes?page=1&limit=10000");
  return response.data.data;
};

export const getDocenteById = async (id: number): Promise<Docente> => {
  const response = await api.get(`/docentes/${id}`);
  return response.data;
};

export const createDocente = async (
  data: Omit<Docente, "id">
): Promise<Docente> => {
  const response = await api.post("/docentes", data);
  return response.data;
};

export const updateDocente = async (id: number, data: Partial<Docente>): Promise<Docente> => {
  const response = await api.put(`/docentes/${id}`, data);
  return response.data;
};

export const deleteDocente = async (id: number): Promise<void> => {
  await api.delete(`/docentes/${id}`);
};

export const getDocentesPorDepartamento = async () => {
  const response = await api.get("/docentes/departamento/count");
  return response.data;
};

// ========== MATERIAS ==========

export const getMaterias = async (page = 1, limit = 20, search?: string, nivel?: string): Promise<PaginatedResponse<Materia>> => {
  let url = `/materias?page=${page}&limit=${limit}`;
  if (search) url += `&search=${encodeURIComponent(search)}`;
  if (nivel) url += `&nivel=${encodeURIComponent(nivel)}`;
  const response = await api.get(url);
  return response.data;
};

export const getAllMaterias = async (): Promise<Materia[]> => {
  const response = await api.get("/materias?page=1&limit=10000");
  return response.data.data;
};

export const createMateria = async (
  data: Omit<Materia, "id">
): Promise<Materia> => {
  const response = await api.post("/materias", data);
  return response.data;
};

export const updateMateria = async (id: number, data: Partial<Materia>): Promise<Materia> => {
  const response = await api.put(`/materias/${id}`, data);
  return response.data;
};

export const deleteMateria = async (id: number): Promise<void> => {
  await api.delete(`/materias/${id}`);
};

export const getMateriasPorNivel = async (
  nivel: string
): Promise<Materia[]> => {
  const response = await api.get(`/materias/nivel/${nivel}`);
  return response.data;
};

// ========== ASIGNACIONES ==========

export const getAsignaciones = async (page = 1, limit = 20, search?: string, periodo?: string): Promise<PaginatedResponse<Asignacion>> => {
  let url = `/asignaciones?page=${page}&limit=${limit}`;
  if (search) url += `&search=${encodeURIComponent(search)}`;
  if (periodo) url += `&periodo=${encodeURIComponent(periodo)}`;
  const response = await api.get(url);
  return response.data;
};

export const createAsignacion = async (data: {
  docenteId: number;
  materiaId: number;
  periodo: string;
}): Promise<Asignacion> => {
  const response = await api.post("/asignaciones", data);
  return response.data;
};

export const updateAsignacion = async (id: number, data: { docenteId?: number; materiaId?: number; periodo?: string }): Promise<Asignacion> => {
  const response = await api.put(`/asignaciones/${id}`, data);
  return response.data;
};

export const deleteAsignacion = async (id: number): Promise<void> => {
  await api.delete(`/asignaciones/${id}`);
};

export const getAsignacionesPorPeriodo = async (
  periodo: string
): Promise<Asignacion[]> => {
  const response = await api.get(`/asignaciones/periodo/${periodo}`);
  return response.data;
};
