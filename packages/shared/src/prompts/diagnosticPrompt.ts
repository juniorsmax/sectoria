import type { Sector } from '../types/Sector.ts';

/**
 * Genera el prompt para que la IA cree preguntas de diagnóstico específicas del sector.
 * Responde con JSON: array de objetos DiagnosticQuestion.
 */
export function buildDiagnosticPrompt(sector: Sector): string {
  return `Eres un consultor experto en transformación digital para el sector "${sector.name}".

Basándote en estos procesos actuales del sector:
${sector.currentProcesses.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Y estas necesidades conocidas:
${sector.needs.map((n, i) => `${i + 1}. ${n}`).join('\n')}

Genera exactamente 12 preguntas de diagnóstico de madurez digital. Cada pregunta debe:
- Ser específica para el sector "${sector.name}"
- Tener exactamente 4 opciones de respuesta con scoring 0, 1, 2 y 3
- Cubrir una de estas categorías (1-2 preguntas por categoría):
  * Gestión operativa
  * Digitalización básica
  * Gestión de clientes
  * Comunicación
  * Análisis de datos
  * Automatización
  * Presencia digital
  * Marketing digital
  * Gestión financiera
  * Uso de IA

Responde SOLO con un JSON válido con esta estructura exacta:
[
  {
    "id": "q1",
    "category": "Gestión operativa",
    "question": "¿Cómo gestionan las [proceso específico del sector]?",
    "options": [
      { "id": "q1-0", "text": "Descripción opción más básica (score 0)", "score": 0 },
      { "id": "q1-1", "text": "Descripción opción básica-media (score 1)", "score": 1 },
      { "id": "q1-2", "text": "Descripción opción avanzada (score 2)", "score": 2 },
      { "id": "q1-3", "text": "Descripción opción óptima (score 3)", "score": 3 }
    ]
  }
]`;
}
