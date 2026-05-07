import type {
  DiagnosticAnswer,
  DiagnosticCategory,
  DiagnosticResult,
  CategoryScore,
  EstimatedROI,
  MaturityLevel,
} from '../types/Diagnostic.ts';
import type { Sector } from '../types/Sector.ts';
import { DIAGNOSTIC_CATEGORIES } from '../types/Diagnostic.ts';
import {
  MAX_SCORE_PER_QUESTION,
  getMaturityLevel,
} from '../constants/index.ts';

/**
 * Calcula los scores por categoría a partir de las respuestas del usuario.
 * Cada categoría tiene 1-2 preguntas; el score se normaliza a porcentaje.
 */
export function calcularScoresPorCategoria(
  answers: DiagnosticAnswer[]
): CategoryScore[] {
  const porCategoria = new Map<DiagnosticCategory, { total: number; count: number }>();

  for (const answer of answers) {
    const existing = porCategoria.get(answer.category) ?? { total: 0, count: 0 };
    porCategoria.set(answer.category, {
      total: existing.total + answer.score,
      count: existing.count + 1,
    });
  }

  return DIAGNOSTIC_CATEGORIES.map((category: DiagnosticCategory) => {
    const data = porCategoria.get(category) ?? { total: 0, count: 1 };
    const maxScore = data.count * MAX_SCORE_PER_QUESTION;
    const percentage = maxScore > 0 ? Math.round((data.total / maxScore) * 100) : 0;
    return {
      category,
      score: data.total,
      maxScore,
      percentage,
    };
  });
}

/**
 * Calcula el score global de madurez (0-100) a partir de todas las respuestas.
 */
export function calcularScoreGlobal(answers: DiagnosticAnswer[]): number {
  if (answers.length === 0) return 0;
  const totalObtenido = answers.reduce((sum, a) => sum + a.score, 0);
  const maxPosible = answers.length * MAX_SCORE_PER_QUESTION;
  return Math.round((totalObtenido / maxPosible) * 100);
}

/**
 * Identifica las necesidades prioritarias del sector según el score.
 * Las categorías con menor puntuación determinan las necesidades más urgentes.
 */
export function detectarNecesidades(
  sector: Sector,
  categoryScores: CategoryScore[]
): string[] {
  const categoriasDebiles = categoryScores
    .filter((cs) => cs.percentage < 50)
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, 5)
    .map((cs) => cs.category);

  const mapeoCategoriaIndex: Record<DiagnosticCategory, number> = {
    'Gestión operativa': 0,
    'Digitalización básica': 1,
    'Gestión de clientes': 2,
    'Comunicación': 3,
    'Análisis de datos': 4,
    'Automatización': 5,
    'Presencia digital': 6,
    'Marketing digital': 7,
    'Gestión financiera': 8,
    'Uso de IA': 9,
  };

  const necesidades: string[] = [];

  for (const categoria of categoriasDebiles) {
    const idx = mapeoCategoriaIndex[categoria];
    if (idx !== undefined && sector.needs[idx]) {
      necesidades.push(sector.needs[idx]);
    }
  }

  // Completar con necesidades del sector si hay pocas detectadas
  if (necesidades.length < 3) {
    for (const necesidad of sector.needs) {
      if (!necesidades.includes(necesidad) && necesidades.length < 5) {
        necesidades.push(necesidad);
      }
    }
  }

  return necesidades;
}

/**
 * Selecciona soluciones IA recomendadas según el score y el sector.
 * Prioriza soluciones básicas para scores bajos, avanzadas para scores altos.
 */
export function recomendarSoluciones(
  sector: Sector,
  score: number
): string[] {
  const totalSoluciones = sector.aiSolutions.length;
  let seleccionadas: string[];

  if (score <= 30) {
    // Soluciones básicas (primeras del array)
    seleccionadas = sector.aiSolutions.slice(0, Math.min(4, totalSoluciones));
  } else if (score <= 60) {
    // Soluciones intermedias
    const inicio = Math.floor(totalSoluciones * 0.2);
    seleccionadas = sector.aiSolutions.slice(inicio, inicio + 5);
  } else {
    // Soluciones avanzadas (últimas del array)
    seleccionadas = sector.aiSolutions.slice(-5);
  }

  return seleccionadas;
}

/**
 * Estima el ROI anual basándose en el sector y el nivel de madurez.
 * Los valores son estimaciones conservadoras basadas en casos reales del sector.
 */
export function estimarROI(sector: Sector, score: number): EstimatedROI {
  // Base de ahorro por sector (€/año con digitalización básica)
  const baseAhorroPorSector: Record<number, number> = {
    1: 25000,  // Hostelería
    2: 18000,  // Comercio minorista
    3: 30000,  // Salud y bienestar
    4: 22000,  // Educación
    5: 35000,  // Logística y transporte
    6: 28000,  // Construcción
    7: 40000,  // Industria y manufactura
    8: 20000,  // Agricultura
    9: 32000,  // Inmobiliaria
    10: 45000, // Servicios financieros
    11: 26000, // Deporte y ocio
    12: 24000, // Belleza y estética
    13: 38000, // Automoción
    14: 29000, // Turismo
    15: 34000, // Alimentación
    16: 27000, // Retail online
    17: 42000, // Servicios profesionales
  };

  const baseAhorro = baseAhorroPorSector[sector.id] ?? 25000;
  // A menor score, mayor potencial de ahorro (más margen de mejora)
  const multiplicador = score < 40 ? 1.4 : score < 60 ? 1.2 : 1.0;
  const savingsPerYear = Math.round(baseAhorro * multiplicador);

  const hoursFreedPerMonth = score < 40 ? 40 : score < 60 ? 25 : 15;
  const productivityIncrease = score < 40 ? '35-50%' : score < 60 ? '20-35%' : '10-20%';

  return { savingsPerYear, hoursFreedPerMonth, productivityIncrease };
}

/**
 * Genera el resultado completo del diagnóstico a partir de los inputs del wizard.
 */
export function generarResultadoDiagnostico(params: {
  sectorId: number;
  sector: Sector;
  subsector: string;
  businessName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  answers: DiagnosticAnswer[];
}): DiagnosticResult {
  const {
    sectorId,
    sector,
    subsector,
    businessName,
    contactName,
    contactPhone,
    contactEmail,
    answers,
  } = params;

  const overallScore = calcularScoreGlobal(answers);
  const maturityLevel: MaturityLevel = getMaturityLevel(overallScore);
  const categoryScores = calcularScoresPorCategoria(answers);
  const detectedNeeds = detectarNecesidades(sector, categoryScores);
  const recommendedSolutions = recomendarSoluciones(sector, overallScore);
  const estimatedROI = estimarROI(sector, overallScore);

  return {
    sectorId,
    subsector,
    businessName,
    contactName,
    contactPhone,
    contactEmail,
    overallScore,
    maturityLevel,
    categoryScores,
    detectedNeeds,
    recommendedSolutions,
    estimatedROI,
    date: new Date().toISOString(),
  };
}
