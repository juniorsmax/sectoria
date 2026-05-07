import type { MaturityLevel } from '../types/Diagnostic.ts';

/**
 * Umbrales de madurez digital por score (0-100).
 */
export const MATURITY_THRESHOLDS = [
  { min: 0,  max: 20,  level: 'Crítico'        as MaturityLevel, color: '#E74C3C', description: 'El negocio opera de forma completamente analógica. La transformación digital es urgente.' },
  { min: 21, max: 40,  level: 'Básico'          as MaturityLevel, color: '#E67E22', description: 'Digitalización mínima. Hay herramientas puntuales pero sin integración ni estrategia.' },
  { min: 41, max: 60,  level: 'En desarrollo'   as MaturityLevel, color: '#F1C40F', description: 'Se están adoptando herramientas digitales. Falta integración y aprovechamiento de datos.' },
  { min: 61, max: 80,  level: 'Avanzado'        as MaturityLevel, color: '#27AE60', description: 'Digitalización sólida. Usa datos para tomar decisiones y tiene procesos automatizados.' },
  { min: 81, max: 100, level: 'Líder digital'   as MaturityLevel, color: '#2E86C1', description: 'Excelencia digital. IA integrada, procesos automatizados y decisiones basadas en datos.' },
] as const;

/**
 * Calcula el nivel de madurez a partir de un score 0-100.
 */
export function getMaturityLevel(score: number): MaturityLevel {
  const threshold = MATURITY_THRESHOLDS.find(
    (t) => score >= t.min && score <= t.max
  );
  return threshold?.level ?? 'Crítico';
}

/**
 * Obtiene el color asociado a un nivel de madurez.
 */
export function getMaturityColor(level: MaturityLevel): string {
  return MATURITY_THRESHOLDS.find((t) => t.level === level)?.color ?? '#E74C3C';
}

/**
 * Obtiene la descripción de un nivel de madurez.
 */
export function getMaturityDescription(level: MaturityLevel): string {
  return (
    MATURITY_THRESHOLDS.find((t) => t.level === level)?.description ?? ''
  );
}

/**
 * Score máximo por pregunta (escala 0-3).
 */
export const MAX_SCORE_PER_QUESTION = 3;

/**
 * Número de preguntas del cuestionario estándar.
 */
export const QUESTIONS_PER_DIAGNOSTIC = 12;

/**
 * Score máximo teórico del diagnóstico.
 */
export const MAX_RAW_SCORE = MAX_SCORE_PER_QUESTION * QUESTIONS_PER_DIAGNOSTIC;
