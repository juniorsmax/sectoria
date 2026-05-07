import type { Sector } from '../types/Sector.ts';
import rawData from './sectors-data.json';

/**
 * Datos crudos del JSON tal como vienen del archivo.
 * El JSON usa campos en camelCase para coincidir con la interfaz Sector.
 */
interface RawSectorData {
  version: string;
  lastUpdated: string;
  totalSectors: number;
  totalSubsectors: number;
  totalProcesses: number;
  totalNeeds: number;
  totalSolutions: number;
  sectors: Array<{
    id: number;
    name: string;
    color: string;
    icon: string;
    subsectors: string[];
    currentProcesses: string[];
    needs: string[];
    aiSolutions: string[];
    kpis: string[];
  }>;
}

const data = rawData as RawSectorData;

/**
 * Lista completa de los 17 sectores económicos.
 * Fuente de verdad de toda la aplicación. No mutar.
 */
export const SECTORS: Sector[] = data.sectors;

/**
 * Metadatos del dataset.
 */
export const SECTORS_META = {
  version: data.version,
  lastUpdated: data.lastUpdated,
  totalSectors: data.totalSectors,
  totalSubsectors: data.totalSubsectors,
  totalProcesses: data.totalProcesses,
  totalNeeds: data.totalNeeds,
  totalSolutions: data.totalSolutions,
} as const;

/**
 * Mapa de acceso rápido por ID.
 */
export const SECTORS_BY_ID: Record<number, Sector> = Object.fromEntries(
  SECTORS.map((s) => [s.id, s])
);

/**
 * Obtiene un sector por ID. Lanza error si no existe.
 */
export function getSectorById(id: number): Sector {
  const sector = SECTORS_BY_ID[id];
  if (!sector) {
    throw new Error(`Sector con id ${id} no encontrado`);
  }
  return sector;
}

/**
 * Busca sectores y subsectores por texto.
 * Retorna los sectores que coinciden, marcando los subsectores que también coinciden.
 */
export function searchSectors(
  query: string
): Array<{ sector: Sector; matchedSubsectors: string[] }> {
  const q = query.toLowerCase().trim();
  if (!q) return SECTORS.map((sector) => ({ sector, matchedSubsectors: [] }));

  return SECTORS.reduce<Array<{ sector: Sector; matchedSubsectors: string[] }>>(
    (acc, sector) => {
      const nameMatch = sector.name.toLowerCase().includes(q);
      const matchedSubsectors = sector.subsectors.filter((sub) =>
        sub.toLowerCase().includes(q)
      );

      if (nameMatch || matchedSubsectors.length > 0) {
        acc.push({ sector, matchedSubsectors: nameMatch ? sector.subsectors : matchedSubsectors });
      }
      return acc;
    },
    []
  );
}
