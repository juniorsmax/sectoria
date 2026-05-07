# COMMANDS.md — Guía de Comandos para Claude Code

## PASO 0: Preparación (HAZLO TÚ ANTES DE ABRIR CLAUDE CODE)

### 0.1 Crear la carpeta del proyecto en tu Mac
```bash
mkdir -p ~/Desktop/sectoria
```

### 0.2 Copiar los archivos del brief a la carpeta
Copia estos 3 archivos a `~/Desktop/sectoria/`:
- `CLAUDE.md`
- `PROJECT_BRIEF.md`
- `data/sectors-data.json` (dentro de una subcarpeta `data/`)

### 0.3 Abrir Claude Code en la carpeta
```bash
cd ~/Desktop/sectoria
claude
```

---

## PASO 1: Inicializar el proyecto

Copia y pega este comando en Claude Code:

```
Lee el archivo CLAUDE.md y PROJECT_BRIEF.md completos. 
Luego inicializa el proyecto FASE 1 según el brief:

1. Crea el proyecto React + Vite + TypeScript + Tailwind CSS en packages/web/
2. Instala las dependencias: zustand, recharts, lucide-react
3. Copia data/sectors-data.json a packages/shared/src/constants/
4. Crea los tipos TypeScript para Sector, DiagnosticResult, Lead y Solution según el brief
5. Muéstrame la estructura creada

Usa la inteligencia necesaria, no escatimes en tokens. Código production-ready.
```

---

## PASO 2: Construir el Selector de Sectores

```
Construye el MÓDULO 1: Selector de Sectores según PROJECT_BRIEF.md.

Crea estos componentes:
- SectorGrid: grid responsivo (4 cols desktop, 2 móvil) con las 17 tarjetas de sector
- SectorCard: tarjeta con icono emoji, nombre, color del sector, nº de subsectores
- SubsectorSelector: al hacer clic en un sector, se despliegan sus subsectores
- SearchBar: búsqueda en tiempo real que filtra sectores y subsectores

Carga los datos desde sectors-data.json. 
Diseño profesional con animaciones suaves, NO genérico.
Cada sector debe usar su color propio (definido en el JSON).
Mobile first.
```

---

## PASO 3: Construir el Diagnóstico

```
Construye el MÓDULO 2: Diagnóstico Inteligente según PROJECT_BRIEF.md.

1. DiagnosticWizard: wizard de pasos con barra de progreso
2. QuestionCard: preguntas con 4 opciones (scoring 0-3)
3. Genera las preguntas basándote en los "currentProcesses" y "needs" de cada sector
4. 10 categorías de evaluación: gestión operativa, digitalización, CRM, comunicación, datos, automatización, presencia digital, marketing, finanzas, uso de IA
5. Al finalizar: calcular score 0-100 y nivel de madurez
6. ScoreDisplay: gauge/termómetro visual del score
7. MaturityRadar: gráfico radar con Recharts mostrando las 10 categorías
8. DiagnosticReport: informe completo con necesidades detectadas y soluciones recomendadas

El cuestionario debe adaptarse según el sector seleccionado.
Incluir formulario inicial para datos del negocio (nombre, contacto, teléfono, email).
```

---

## PASO 4: Catálogo de Soluciones

```
Construye el MÓDULO 3: Catálogo de Soluciones según PROJECT_BRIEF.md.

1. SolutionCatalog: lista filtrable de las 154 soluciones IA de todos los sectores
2. SolutionCard: tarjeta expandible con nombre, descripción, beneficio, complejidad, coste estimado
3. SolutionFilter: filtros por sector, complejidad (Baja/Media/Alta), categoría
4. Generar datos de complejidad, coste estimado y tiempo de implementación para cada solución
5. Las soluciones se cargan desde el JSON (campo aiSolutions)

Diseño limpio, profesional. Permitir marcar soluciones como "seleccionadas" para la propuesta.
```

---

## PASO 5: Generador de Propuestas con IA

```
Construye el MÓDULO 4: Generador de Propuestas según PROJECT_BRIEF.md.

1. ProposalBuilder: toma el resultado del diagnóstico y las soluciones seleccionadas
2. Integra la API de Anthropic (claude-sonnet-4-20250514) para generar textos persuasivos
3. Los prompts están en la sección 8 del brief - úsalos
4. ProposalPreview: vista previa del documento completo
5. ProposalExport: genera archivo .docx con docx-js (instalar npm docx)
   - Portada profesional
   - Resumen ejecutivo (generado por IA)
   - Gráfico radar de madurez
   - Necesidades y soluciones propuestas
   - Roadmap de implementación
   - Estimación de ROI
6. Botón de compartir por WhatsApp y email

La API key se lee de VITE_ANTHROPIC_API_KEY.
Manejar errores de API con fallback a textos estáticos.
```

---

## PASO 6: CRM y Pipeline

```
Construye el MÓDULO 5: CRM Pipeline según PROJECT_BRIEF.md.

1. Configurar Supabase: crear tablas leads, diagnostics, proposals, solutions
2. Implementar autenticación con Supabase Auth
3. PipelineBoard: vista Kanban con 7 columnas (Prospecto → Cerrado ganado/perdido)
4. Drag & drop para mover leads entre estados
5. LeadCard: tarjeta con nombre, sector, score, valor estimado
6. LeadDetail: vista completa con historial de diagnósticos y propuestas
7. LeadForm: formulario de creación/edición
8. FollowUpReminder: sistema de recordatorios con fechas

Usar Zustand para estado local + Supabase para persistencia.
```

---

## PASO 7: Dashboard

```
Construye el MÓDULO 6: Dashboard según PROJECT_BRIEF.md.

1. DashboardPage: grid de widgets responsivo
2. SectorDistributionChart: barras horizontales de leads por sector (Recharts)
3. ConversionFunnel: embudo visual del pipeline
4. RevenueProjection: proyección de ingresos basada en pipeline
5. TopSectorsRanking: ranking de sectores por tasa de conversión
6. ActivityFeed: timeline de actividad reciente
7. PendingFollowUps: lista de seguimientos pendientes con alertas

Datos reales de Supabase. Gráficos interactivos con Recharts.
```

---

## PASO 8: App Móvil (cuando la web esté lista)

```
Construye la app móvil con Expo (React Native) en packages/mobile/.

1. Inicializar proyecto Expo con TypeScript
2. Implementar React Navigation con tab bar inferior: Sectores, Diagnóstico, Soluciones, Pipeline, Dashboard
3. Reutilizar lógica de packages/shared/
4. Adaptar componentes para móvil (gestos, tamaños, navegación nativa)
5. Optimizar para uso rápido en reuniones con clientes
6. Modo offline: cachear datos de sectores localmente
```

---

## COMANDOS ÚTILES DURANTE EL DESARROLLO

### Si Claude Code se queda sin contexto:
```
Lee CLAUDE.md y PROJECT_BRIEF.md para recordar el contexto del proyecto.
Estamos en la FASE [X]. Continúa donde lo dejamos.
```

### Para pedir que no escatime:
```
Usa toda la inteligencia necesaria para esta tarea. 
No simplifiques, quiero código production-ready y diseño profesional.
Gasta los tokens que haga falta.
```

### Para revisar el estado:
```
Muéstrame el estado actual del proyecto: qué módulos están completos, 
cuáles faltan, y qué problemas hay pendientes.
```

### Para probar:
```
Arranca el servidor de desarrollo y dime cómo acceder desde mi navegador.
```

---

## NOTAS IMPORTANTES

1. **No saltar fases**: cada módulo depende del anterior
2. **Probar después de cada módulo**: verificar que funciona antes de seguir
3. **Guardar en GitHub**: después de cada fase funcional, hacer commit y push
4. **API Key**: necesitas tu API key de Anthropic configurada antes de la Fase 5
5. **Supabase**: necesitas crear un proyecto en supabase.com antes de la Fase 6
