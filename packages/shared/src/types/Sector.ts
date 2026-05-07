/**
 * Representa un sector económico con todos sus datos asociados.
 * Es la entidad central de la aplicación — todos los módulos derivan de ella.
 */
export interface Sector {
  id: number;
  name: string;
  color: string;
  icon: string;
  subsectors: string[];
  currentProcesses: string[];
  needs: string[];
  aiSolutions: string[];
  kpis: string[];
}

/**
 * Vista reducida del sector para listados y selectores.
 * Evita pasar el objeto completo cuando solo se necesitan datos básicos.
 */
export interface SectorSummary {
  id: number;
  name: string;
  color: string;
  icon: string;
  subsectorCount: number;
}

/**
 * Contexto de selección del usuario en el Módulo 1.
 */
export interface SectorSelection {
  sector: Sector;
  subsector: string;
}
