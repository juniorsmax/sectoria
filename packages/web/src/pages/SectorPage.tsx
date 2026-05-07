import { SECTORS_META } from '@sectoria/shared';

export function SectorPage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="section-title">Selector de Sectores</h2>
        <p className="text-text-secondary text-sm mt-1">
          {SECTORS_META.totalSectors} sectores · {SECTORS_META.totalSubsectors} subsectores · {SECTORS_META.totalSolutions} soluciones IA
        </p>
      </div>

      <div className="card">
        <p className="text-text-muted text-sm text-center py-8">
          🚧 Módulo 1 — se construye en el Paso 2
        </p>
      </div>
    </div>
  );
}
