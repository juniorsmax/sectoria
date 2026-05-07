/**
 * Nivel de complejidad de implementación de una solución.
 */
export type SolutionComplexity = 'Baja' | 'Media' | 'Alta';

/**
 * Categoría funcional de la solución.
 */
export type SolutionCategory =
  | 'Automatización'
  | 'IA'
  | 'Digitalización'
  | 'Marketing'
  | 'Gestión';

/**
 * Prioridad de implementación según el nivel de madurez del cliente.
 */
export type SolutionPriority = 'Crítica' | 'Alta' | 'Media' | 'Baja';

/**
 * Solución tecnológica del catálogo.
 * Puede aplicar a uno o varios sectores.
 */
export interface Solution {
  id: string;
  sectorIds: number[];
  name: string;
  description: string;
  benefit: string;
  impactKPI: string;
  complexity: SolutionComplexity;
  estimatedCost: string;
  implementationTime: string;
  category: SolutionCategory;
  priority: SolutionPriority;
  icon: string;
}

/**
 * Solución tal como aparece en el catálogo del sector — versión simplificada
 * extraída directamente del campo aiSolutions del JSON de sectores.
 */
export interface RawSectorSolution {
  sectorId: number;
  text: string;
}
