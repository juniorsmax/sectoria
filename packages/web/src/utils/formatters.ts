/**
 * Formatea un número como moneda en euros.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formatea una fecha ISO en formato legible en español.
 */
export function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoString));
}

/**
 * Formatea una fecha ISO en formato corto.
 */
export function formatDateShort(isoString: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(isoString));
}

/**
 * Retorna el tiempo relativo desde una fecha (ej: "hace 2 días").
 */
export function formatRelativeTime(isoString: string): string {
  const now = Date.now();
  const then = new Date(isoString).getTime();
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffDay > 30) return formatDateShort(isoString);
  if (diffDay > 0) return `hace ${diffDay} ${diffDay === 1 ? 'día' : 'días'}`;
  if (diffHour > 0) return `hace ${diffHour} ${diffHour === 1 ? 'hora' : 'horas'}`;
  if (diffMin > 0) return `hace ${diffMin} ${diffMin === 1 ? 'minuto' : 'minutos'}`;
  return 'ahora mismo';
}

/**
 * Genera un UUID v4 simple (suficiente para IDs del lado cliente).
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Trunca un texto a N caracteres añadiendo "…" si es necesario.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1)}…`;
}
