import type { DiagnosticResult } from '../types/Diagnostic.ts';
import type { Sector } from '../types/Sector.ts';

/**
 * Genera el prompt para que la IA cree los textos persuasivos de la propuesta.
 * Responde con JSON: objeto ProposalTexts.
 */
export function buildProposalPrompt(
  diagnostic: DiagnosticResult,
  sector: Sector
): string {
  return `Eres un consultor senior de transformación digital especializado en el sector "${sector.name}".

Genera una propuesta comercial persuasiva, profesional y específica para el siguiente negocio:

DATOS DEL CLIENTE:
- Negocio: ${diagnostic.businessName}
- Sector: ${sector.name}
- Subsector: ${diagnostic.subsector}
- Score de madurez digital: ${diagnostic.overallScore}/100
- Nivel: ${diagnostic.maturityLevel}

NECESIDADES DETECTADAS:
${diagnostic.detectedNeeds.map((n, i) => `${i + 1}. ${n}`).join('\n')}

SOLUCIONES PROPUESTAS:
${diagnostic.recommendedSolutions.map((s, i) => `${i + 1}. ${s}`).join('\n')}

ROI ESTIMADO:
- Ahorro anual: ${diagnostic.estimatedROI.savingsPerYear.toLocaleString('es-ES')}€/año
- Horas liberadas: ${diagnostic.estimatedROI.hoursFreedPerMonth}h/mes
- Incremento productividad: ${diagnostic.estimatedROI.productivityIncrease}

INSTRUCCIONES:
- Tono: profesional, cercano, nunca genérico
- Incluye datos concretos del sector y del cliente
- Usa el dolor específico del sector para crear urgencia real
- El resumen ejecutivo debe ser el gancho que haga querer leer más
- El cierre debe crear acción inmediata sin ser agresivo

Responde SOLO con un JSON válido con esta estructura exacta:
{
  "resumenEjecutivo": "Párrafo de 100-150 palabras que resume la situación y la oportunidad...",
  "diagnosticoTexto": "Párrafo de 80-120 palabras describiendo la situación actual del negocio...",
  "propuestaValor": "Párrafo de 100-150 palabras presentando las soluciones y su impacto...",
  "roadmapTexto": "Párrafo de 80-120 palabras describiendo el plan de implementación por fases...",
  "cierrePersuasivo": "Párrafo de 60-100 palabras cerrando con llamada a la acción..."
}`;
}
