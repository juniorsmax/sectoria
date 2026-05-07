/**
 * Niveles de madurez digital según el score obtenido.
 * 0-20: Crítico | 21-40: Básico | 41-60: En desarrollo | 61-80: Avanzado | 81-100: Líder digital
 */
export type MaturityLevel =
  | 'Crítico'
  | 'Básico'
  | 'En desarrollo'
  | 'Avanzado'
  | 'Líder digital';

/**
 * Las 10 categorías de evaluación del diagnóstico.
 * Cada una se evalúa de forma independiente y contribuye al score global.
 */
export type DiagnosticCategory =
  | 'Gestión operativa'
  | 'Digitalización básica'
  | 'Gestión de clientes'
  | 'Comunicación'
  | 'Análisis de datos'
  | 'Automatización'
  | 'Presencia digital'
  | 'Marketing digital'
  | 'Gestión financiera'
  | 'Uso de IA';

export const DIAGNOSTIC_CATEGORIES: DiagnosticCategory[] = [
  'Gestión operativa',
  'Digitalización básica',
  'Gestión de clientes',
  'Comunicación',
  'Análisis de datos',
  'Automatización',
  'Presencia digital',
  'Marketing digital',
  'Gestión financiera',
  'Uso de IA',
];

/**
 * Resultado de una categoría individual del diagnóstico.
 */
export interface CategoryScore {
  category: DiagnosticCategory;
  score: number;
  maxScore: number;
  percentage: number;
}

/**
 * Estimación de retorno sobre inversión calculada tras el diagnóstico.
 */
export interface EstimatedROI {
  savingsPerYear: number;
  hoursFreedPerMonth: number;
  productivityIncrease: string;
}

/**
 * Resultado completo del diagnóstico de madurez digital.
 * Se genera al finalizar el cuestionario y es la base para la propuesta.
 */
export interface DiagnosticResult {
  id?: string;
  sectorId: number;
  subsector: string;
  businessName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  overallScore: number;
  maturityLevel: MaturityLevel;
  categoryScores: CategoryScore[];
  detectedNeeds: string[];
  recommendedSolutions: string[];
  estimatedROI: EstimatedROI;
  date: string;
}

/**
 * Pregunta del cuestionario de diagnóstico.
 * Cada opción tiene un peso (0-3) que contribuye al score de su categoría.
 */
export interface DiagnosticQuestion {
  id: string;
  category: DiagnosticCategory;
  question: string;
  options: DiagnosticOption[];
}

export interface DiagnosticOption {
  id: string;
  text: string;
  score: number; // 0-3
}

/**
 * Respuesta del usuario a una pregunta del diagnóstico.
 */
export interface DiagnosticAnswer {
  questionId: string;
  category: DiagnosticCategory;
  selectedOptionId: string;
  score: number;
}

/**
 * Estado del wizard de diagnóstico durante el proceso de respuesta.
 */
export interface DiagnosticSession {
  sectorId: number;
  subsector: string;
  businessName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  questions: DiagnosticQuestion[];
  answers: DiagnosticAnswer[];
  currentStep: number;
  isComplete: boolean;
}
