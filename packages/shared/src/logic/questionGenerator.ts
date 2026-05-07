import type {
  DiagnosticQuestion,
  DiagnosticCategory,
} from '../types/Diagnostic.ts';
import { DIAGNOSTIC_CATEGORIES } from '../types/Diagnostic.ts';

/**
 * Banco de preguntas base por categoría.
 * Estas preguntas son genéricas y válidas para cualquier sector.
 * La IA del Módulo 2 puede enriquecerlas con contexto específico del sector.
 */
const PREGUNTAS_BASE: Record<DiagnosticCategory, DiagnosticQuestion> = {
  'Gestión operativa': {
    id: 'op-1',
    category: 'Gestión operativa',
    question: '¿Cómo gestiona actualmente los procesos operativos del día a día?',
    options: [
      { id: 'op-1-0', text: 'Todo en papel o de memoria, sin ningún sistema', score: 0 },
      { id: 'op-1-1', text: 'Excel o documentos compartidos básicos', score: 1 },
      { id: 'op-1-2', text: 'Software específico para algunos procesos clave', score: 2 },
      { id: 'op-1-3', text: 'Sistema integrado que conecta todos los procesos', score: 3 },
    ],
  },
  'Digitalización básica': {
    id: 'dig-1',
    category: 'Digitalización básica',
    question: '¿Qué presencia digital tiene actualmente el negocio?',
    options: [
      { id: 'dig-1-0', text: 'Sin presencia digital (ni web ni redes sociales)', score: 0 },
      { id: 'dig-1-1', text: 'Solo Google My Business o redes sociales básicas', score: 1 },
      { id: 'dig-1-2', text: 'Web activa + redes sociales con publicación regular', score: 2 },
      { id: 'dig-1-3', text: 'Web optimizada + RRSS activas + Google Ads + reseñas gestionadas', score: 3 },
    ],
  },
  'Gestión de clientes': {
    id: 'crm-1',
    category: 'Gestión de clientes',
    question: '¿Cómo gestiona la información y el seguimiento de sus clientes?',
    options: [
      { id: 'crm-1-0', text: 'Sin sistema — contactos en el móvil o en papel', score: 0 },
      { id: 'crm-1-1', text: 'Agenda o hoja de cálculo con datos básicos', score: 1 },
      { id: 'crm-1-2', text: 'Software CRM básico (HubSpot free, Zoho básico)', score: 2 },
      { id: 'crm-1-3', text: 'CRM completo con automatizaciones, historial y seguimiento', score: 3 },
    ],
  },
  'Comunicación': {
    id: 'com-1',
    category: 'Comunicación',
    question: '¿Cómo se comunica con clientes y proveedores?',
    options: [
      { id: 'com-1-0', text: 'Solo teléfono o en persona', score: 0 },
      { id: 'com-1-1', text: 'WhatsApp personal y email de vez en cuando', score: 1 },
      { id: 'com-1-2', text: 'Email corporativo + WhatsApp Business con catálogo', score: 2 },
      { id: 'com-1-3', text: 'Omnicanal: email + chat + bot + llamadas grabadas + CRM integrado', score: 3 },
    ],
  },
  'Análisis de datos': {
    id: 'dat-1',
    category: 'Análisis de datos',
    question: '¿Mide y analiza los resultados de su negocio?',
    options: [
      { id: 'dat-1-0', text: 'No medimos nada de forma sistemática', score: 0 },
      { id: 'dat-1-1', text: 'Revisamos ventas totales al mes pero poco más', score: 1 },
      { id: 'dat-1-2', text: 'KPIs básicos: ventas, costes, margen y algún indicador de cliente', score: 2 },
      { id: 'dat-1-3', text: 'Dashboard en tiempo real con KPIs avanzados y alertas automáticas', score: 3 },
    ],
  },
  'Automatización': {
    id: 'aut-1',
    category: 'Automatización',
    question: '¿Qué procesos tiene automatizados actualmente?',
    options: [
      { id: 'aut-1-0', text: 'Ninguno — todo se hace manualmente', score: 0 },
      { id: 'aut-1-1', text: 'Algún recordatorio o plantilla de email manual', score: 1 },
      { id: 'aut-1-2', text: 'Confirmaciones automáticas, facturas automáticas o similar', score: 2 },
      { id: 'aut-1-3', text: 'Flujos completos automatizados: pedidos, recordatorios, cobros, informes', score: 3 },
    ],
  },
  'Presencia digital': {
    id: 'pre-1',
    category: 'Presencia digital',
    question: '¿Puede el cliente comprar, reservar o pedir online?',
    options: [
      { id: 'pre-1-0', text: 'No, solo de forma presencial o por teléfono', score: 0 },
      { id: 'pre-1-1', text: 'Pueden contactar online pero el proceso se cierra offline', score: 1 },
      { id: 'pre-1-2', text: 'E-commerce o reservas online funcionando (aunque sea básico)', score: 2 },
      { id: 'pre-1-3', text: 'Experiencia digital completa: compra, pago, tracking y soporte online', score: 3 },
    ],
  },
  'Marketing digital': {
    id: 'mkt-1',
    category: 'Marketing digital',
    question: '¿Cómo atrae nuevos clientes actualmente?',
    options: [
      { id: 'mkt-1-0', text: 'Solo boca a boca y clientela fija', score: 0 },
      { id: 'mkt-1-1', text: 'Redes sociales esporádicas sin estrategia clara', score: 1 },
      { id: 'mkt-1-2', text: 'RRSS con contenido regular + alguna campaña de pago', score: 2 },
      { id: 'mkt-1-3', text: 'Estrategia multicanal: SEO + Ads + email marketing + influencers', score: 3 },
    ],
  },
  'Gestión financiera': {
    id: 'fin-1',
    category: 'Gestión financiera',
    question: '¿Cómo gestiona la facturación, cobros y tesorería?',
    options: [
      { id: 'fin-1-0', text: 'Excel manual o gestión completamente delegada a gestoría', score: 0 },
      { id: 'fin-1-1', text: 'Software de facturación básico (FacturaDirecta, etc.)', score: 1 },
      { id: 'fin-1-2', text: 'ERP básico con contabilidad, facturación y control de gastos', score: 2 },
      { id: 'fin-1-3', text: 'ERP completo con tesorería en tiempo real, previsiones y BI financiero', score: 3 },
    ],
  },
  'Uso de IA': {
    id: 'ia-1',
    category: 'Uso de IA',
    question: '¿Utiliza herramientas de Inteligencia Artificial en su negocio?',
    options: [
      { id: 'ia-1-0', text: 'No, no usamos ninguna herramienta de IA', score: 0 },
      { id: 'ia-1-1', text: 'ChatGPT u otras IA generativas de forma puntual y personal', score: 1 },
      { id: 'ia-1-2', text: 'IA integrada en algún proceso: atención al cliente, textos, análisis', score: 2 },
      { id: 'ia-1-3', text: 'IA como pilar del negocio: predicción, automatización y personalización', score: 3 },
    ],
  },
};

/**
 * Preguntas adicionales específicas por categoría (se añaden al banco para mayor profundidad).
 */
const PREGUNTAS_ADICIONALES: Partial<Record<DiagnosticCategory, DiagnosticQuestion>> = {
  'Gestión operativa': {
    id: 'op-2',
    category: 'Gestión operativa',
    question: '¿Cómo gestiona el inventario o stock de su negocio?',
    options: [
      { id: 'op-2-0', text: 'A ojo o con conteo manual periódico', score: 0 },
      { id: 'op-2-1', text: 'Excel actualizado manualmente', score: 1 },
      { id: 'op-2-2', text: 'Software de gestión con alertas de mínimos', score: 2 },
      { id: 'op-2-3', text: 'Sistema automático con pedidos a proveedores integrados', score: 3 },
    ],
  },
  'Marketing digital': {
    id: 'mkt-2',
    category: 'Marketing digital',
    question: '¿Tiene algún programa de fidelización o retención de clientes?',
    options: [
      { id: 'mkt-2-0', text: 'No, no tenemos ningún programa de fidelización', score: 0 },
      { id: 'mkt-2-1', text: 'Tarjeta de sellos física o descuento informal para repetidores', score: 1 },
      { id: 'mkt-2-2', text: 'Programa digital de puntos o tarjeta cliente con app', score: 2 },
      { id: 'mkt-2-3', text: 'CRM con segmentación, campañas personalizadas y LTV tracking', score: 3 },
    ],
  },
};

/**
 * Retorna el cuestionario completo de 12 preguntas para cualquier sector.
 * Las 10 preguntas base cubren las 10 categorías, y se añaden 2 preguntas adicionales
 * para las categorías más relevantes en el diagnóstico.
 */
export function generarCuestionarioBase(): DiagnosticQuestion[] {
  const preguntas: DiagnosticQuestion[] = DIAGNOSTIC_CATEGORIES.map(
    (cat) => PREGUNTAS_BASE[cat]
  );

  // Añadir preguntas adicionales para completar hasta 12
  const adicionales = Object.values(PREGUNTAS_ADICIONALES).slice(0, 2);
  return [...preguntas, ...adicionales];
}

/**
 * Genera un ID de sesión único para el diagnóstico.
 */
export function generarIdSesion(): string {
  return `diag-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
