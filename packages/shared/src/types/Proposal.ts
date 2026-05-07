import type { DiagnosticResult } from './Diagnostic.ts';
import type { Solution } from './Solution.ts';

/**
 * Estado de una propuesta.
 */
export type ProposalStatus = 'borrador' | 'lista' | 'enviada' | 'aceptada' | 'rechazada';

/**
 * Textos generados por IA para la propuesta comercial.
 */
export interface ProposalTexts {
  resumenEjecutivo: string;
  diagnosticoTexto: string;
  propuestaValor: string;
  roadmapTexto: string;
  cierrePersuasivo: string;
}

/**
 * Propuesta comercial completa.
 * Combina el diagnóstico, las soluciones seleccionadas y los textos generados por IA.
 */
export interface Proposal {
  id: string;
  leadId: string;
  diagnosticResult: DiagnosticResult;
  selectedSolutions: Solution[];
  generatedTexts?: ProposalTexts;
  title: string;
  totalValue: number;
  status: ProposalStatus;
  sentAt?: string;
  fileUrl?: string;
  createdAt: string;
  updatedAt: string;
}
