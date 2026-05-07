import type { DiagnosticResult } from './Diagnostic.ts';

/**
 * Estados del pipeline comercial.
 * El lead avanza secuencialmente, aunque puede perderse en cualquier etapa.
 */
export type PipelineStatus =
  | 'Prospecto'
  | 'Contactado'
  | 'Diagnosticado'
  | 'Propuesta enviada'
  | 'Negociación'
  | 'Cerrado ganado'
  | 'Cerrado perdido';

export const PIPELINE_STATUSES: PipelineStatus[] = [
  'Prospecto',
  'Contactado',
  'Diagnosticado',
  'Propuesta enviada',
  'Negociación',
  'Cerrado ganado',
  'Cerrado perdido',
];

/**
 * Nota de seguimiento asociada a un lead.
 */
export interface LeadNote {
  id: string;
  text: string;
  createdAt: string;
  type: 'llamada' | 'email' | 'reunión' | 'whatsapp' | 'nota';
}

/**
 * Lead / Oportunidad comercial.
 * Es el eje del CRM — un lead puede tener múltiples diagnósticos y propuestas.
 */
export interface Lead {
  id: string;
  businessName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  sectorId: number;
  subsector: string;
  status: PipelineStatus;
  diagnosticResult?: DiagnosticResult;
  proposalSent?: boolean;
  proposalDate?: string;
  estimatedValue: number;
  notes: LeadNote[];
  followUpDate?: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Vista resumen del lead para tarjetas Kanban y listados.
 */
export interface LeadSummary {
  id: string;
  businessName: string;
  contactName: string;
  sectorId: number;
  status: PipelineStatus;
  overallScore?: number;
  estimatedValue: number;
  followUpDate?: string;
  updatedAt: string;
}
