# PROJECT BRIEF: SectorIA — Herramienta de Diagnóstico y Propuesta Comercial por Sector

## ¿Qué es este documento?

Este es el brief del proyecto (la especificación completa). Contiene TODO lo que necesitas saber para construir la aplicación: qué hace, cómo funciona, qué tecnologías usar, y los datos de los 17 sectores económicos con sus 182 subsectores.

**Lee este documento completo antes de escribir una sola línea de código.**

---

## 1. VISIÓN DEL PRODUCTO

### Nombre: SectorIA
### Tagline: "Diagnostica. Propone. Cierra."

**SectorIA** es una aplicación web + móvil que permite a un consultor/vendedor:

1. **Diagnosticar** la madurez digital de cualquier comercio o industria
2. **Identificar** sus problemas y necesidades específicas según su sector
3. **Proponer** soluciones personalizadas con IA
4. **Generar** documentos profesionales de propuesta comercial
5. **Gestionar** el pipeline de leads y clientes por sector

### Usuarios objetivo
- Consultores de transformación digital
- Vendedores de soluciones tecnológicas
- Agencias de desarrollo e IA
- Autónomos que ofrecen servicios de digitalización

### Propuesta de valor
El consultor llega a un negocio (ej: un mayorista de frutas en Mercabarna), abre SectorIA en su móvil, selecciona el sector, responde un cuestionario rápido, y en 2 minutos tiene un informe profesional con diagnóstico + propuesta + estimación de ROI listo para mostrar al cliente.

---

## 2. ARQUITECTURA TÉCNICA

### Stack tecnológico

```
FRONTEND WEB:        React 18 + Vite + TypeScript + Tailwind CSS
FRONTEND MÓVIL:      React Native (Expo) — comparte lógica con web
BACKEND/API:         Node.js + Express (o Next.js API routes)
BASE DE DATOS:       Supabase (PostgreSQL + Auth + Storage)
IA:                  API de Anthropic (Claude Sonnet para generación rápida, Opus para análisis complejos)
GENERACIÓN DOCS:     docx (npm) para Word, jsPDF para PDF
HOSTING:             Vercel (web) + Expo (móvil)
ESTADO GLOBAL:       Zustand
CHARTS:              Recharts
```

### Estructura del proyecto

```
sectoria/
├── CLAUDE.md                    # Configuración de Claude Code
├── PROJECT_BRIEF.md             # Este archivo
├── data/
│   └── sectors-data.json        # Base de datos de los 17 sectores
├── packages/
│   ├── web/                     # App web React
│   │   ├── src/
│   │   │   ├── components/      # Componentes reutilizables
│   │   │   ├── pages/           # Páginas principales
│   │   │   ├── hooks/           # Custom hooks
│   │   │   ├── stores/          # Zustand stores
│   │   │   ├── services/        # API calls, IA, generación docs
│   │   │   ├── types/           # TypeScript types
│   │   │   └── utils/           # Utilidades
│   │   └── package.json
│   ├── mobile/                  # App móvil React Native (Expo)
│   │   ├── src/
│   │   │   ├── screens/         # Pantallas
│   │   │   ├── components/      # Componentes móviles
│   │   │   └── navigation/      # React Navigation
│   │   └── package.json
│   └── shared/                  # Código compartido web + móvil
│       ├── src/
│       │   ├── types/           # Types compartidos
│       │   ├── constants/       # Datos de sectores, KPIs
│       │   ├── logic/           # Lógica de diagnóstico
│       │   └── prompts/         # Prompts de IA por sector
│       └── package.json
├── api/                         # Backend API
│   ├── routes/
│   ├── services/
│   └── middleware/
└── docs/                        # Documentación adicional
```

---

## 3. MÓDULOS DE LA APLICACIÓN

### MÓDULO 1: SELECTOR DE SECTOR (Pantalla inicial)

**Descripción**: Grid visual de los 17 sectores con iconos, colores y conteo de subsectores. Al tocar un sector, se despliegan sus subsectores para selección específica.

**Componentes**:
- `SectorGrid` — Grid responsivo de tarjetas de sector (4 cols desktop, 2 cols móvil)
- `SectorCard` — Tarjeta individual con icono, nombre, nº subsectores, color identificativo
- `SubsectorSelector` — Lista desplegable de subsectores al seleccionar un sector
- `SearchBar` — Búsqueda por nombre de sector o subsector

**Datos**: Los 17 sectores y 182 subsectores del archivo `sectors-data.json`

**UX**:
- Diseño limpio, profesional, con identidad visual fuerte
- Cada sector tiene un color propio (definido en los datos)
- Animación suave al desplegar subsectores
- Búsqueda en tiempo real con filtrado

---

### MÓDULO 2: DIAGNÓSTICO INTELIGENTE

**Descripción**: Cuestionario dinámico que evalúa la madurez digital del negocio. Las preguntas se adaptan según el sector y subsector seleccionado. Al finalizar genera un score y un informe.

**Flujo**:
1. Se carga el cuestionario específico del sector seleccionado
2. El usuario (consultor) responde 10-15 preguntas junto al cliente
3. Cada pregunta tiene opciones predefinidas con scoring (0-3)
4. Al finalizar se calcula el score de madurez digital (0-100)
5. Se genera el informe de diagnóstico automáticamente

**Categorías de evaluación** (aplicar a todos los sectores):
1. **Gestión operativa**: ¿Cómo gestionan sus procesos del día a día?
2. **Digitalización básica**: ¿Tienen web, RRSS, Google Business?
3. **Gestión de clientes**: ¿Usan CRM o sistema de fidelización?
4. **Comunicación**: ¿Cómo se comunican con clientes y proveedores?
5. **Análisis de datos**: ¿Miden KPIs? ¿Toman decisiones basadas en datos?
6. **Automatización**: ¿Qué procesos tienen automatizados?
7. **Presencia digital**: ¿E-commerce, reservas online, pedidos digitales?
8. **Marketing digital**: ¿SEO, RRSS, email marketing, publicidad?
9. **Gestión financiera**: ¿Facturación, cobros, tesorería digitalizados?
10. **Uso de IA**: ¿Usan alguna herramienta de IA actualmente?

**Componentes**:
- `DiagnosticWizard` — Wizard de pasos con progress bar
- `QuestionCard` — Tarjeta de pregunta con opciones seleccionables
- `ScoreDisplay` — Visualización del score con gauge/termómetro
- `MaturityRadar` — Gráfico radar con las 10 categorías
- `DiagnosticReport` — Informe completo generado

**Resultado del diagnóstico**:
```typescript
interface DiagnosticResult {
  sectorId: number;
  subsector: string;
  businessName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  overallScore: number; // 0-100
  maturityLevel: 'Crítico' | 'Básico' | 'En desarrollo' | 'Avanzado' | 'Líder digital';
  categoryScores: {
    category: string;
    score: number;
    maxScore: number;
    percentage: number;
  }[];
  detectedNeeds: string[]; // Necesidades identificadas del sector
  recommendedSolutions: string[]; // Soluciones IA recomendadas
  estimatedROI: {
    savingsPerYear: number;
    hoursFreedPerMonth: number;
    productivityIncrease: string;
  };
  date: string;
}
```

---

### MÓDULO 3: CATÁLOGO DE SOLUCIONES

**Descripción**: Base de datos navegable de todas las soluciones por sector. Cada solución tiene descripción, beneficio, KPI de impacto, nivel de complejidad y coste estimado.

**Componentes**:
- `SolutionCatalog` — Lista filtrable de soluciones
- `SolutionCard` — Tarjeta de solución con detalles expandibles
- `SolutionFilter` — Filtros por sector, complejidad, coste, impacto
- `SolutionDetail` — Vista detallada con demo/ejemplo cuando sea posible

**Datos por solución**:
```typescript
interface Solution {
  id: string;
  sectorIds: number[];         // Puede aplicar a varios sectores
  name: string;
  description: string;
  benefit: string;
  impactKPI: string;
  complexity: 'Baja' | 'Media' | 'Alta';
  estimatedCost: string;       // Rango: "500-1500€", "2000-5000€", etc.
  implementationTime: string;  // "1-2 semanas", "1-3 meses", etc.
  category: 'Automatización' | 'IA' | 'Digitalización' | 'Marketing' | 'Gestión';
  priority: 'Crítica' | 'Alta' | 'Media' | 'Baja';
  icon: string;
}
```

---

### MÓDULO 4: GENERADOR DE PROPUESTAS

**Descripción**: A partir del diagnóstico, genera automáticamente un documento profesional de propuesta comercial personalizado. Usa la API de Claude para generar textos persuasivos adaptados al sector.

**Flujo**:
1. Se toma el resultado del diagnóstico
2. Se seleccionan las soluciones a proponer (automático o manual)
3. La IA genera textos de propuesta adaptados al sector y al nivel del cliente
4. Se genera el documento en Word (.docx) y/o PDF
5. Se puede enviar por email o compartir por WhatsApp

**Estructura del documento generado**:
1. Portada con logo y datos del cliente
2. Resumen ejecutivo (generado por IA)
3. Diagnóstico de situación actual
4. Gráfico radar de madurez digital
5. Necesidades identificadas
6. Soluciones propuestas con detalle y coste
7. Roadmap de implementación por fases
8. Estimación de ROI
9. Condiciones y próximos pasos

**Componentes**:
- `ProposalBuilder` — Constructor visual de la propuesta
- `ProposalPreview` — Vista previa del documento
- `ProposalExport` — Exportación a Word/PDF
- `ProposalShare` — Compartir por email/WhatsApp
- `AITextGenerator` — Servicio que llama a la API de Claude

**Uso de la API de Claude para generación de propuestas**:
```typescript
// Servicio de generación de textos con IA
async function generateProposalText(diagnostic: DiagnosticResult): Promise<ProposalTexts> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',  // Sonnet para velocidad
      max_tokens: 2000,
      messages: [{
        role: 'user',
        content: `Eres un consultor experto en transformación digital para el sector ${diagnostic.sectorId}.
        
        Genera una propuesta comercial persuasiva para el siguiente negocio:
        - Sector: ${sectorName}
        - Subsector: ${diagnostic.subsector}
        - Score de madurez: ${diagnostic.overallScore}/100
        - Nivel: ${diagnostic.maturityLevel}
        - Necesidades detectadas: ${diagnostic.detectedNeeds.join(', ')}
        
        Genera SOLO un JSON con estos campos:
        {
          "resumenEjecutivo": "...",
          "diagnosticoTexto": "...",
          "propuestaValor": "...",
          "roadmapTexto": "...",
          "cierrePersuasivo": "..."
        }`
      }]
    })
  });
  return parseResponse(response);
}
```

---

### MÓDULO 5: CRM DE LEADS (Pipeline comercial)

**Descripción**: Gestión de contactos y seguimiento de oportunidades comerciales organizadas por sector y estado.

**Estados del pipeline**:
1. **Prospecto** — Contacto identificado, pendiente de contactar
2. **Contactado** — Primera conversación realizada
3. **Diagnosticado** — Diagnóstico completado
4. **Propuesta enviada** — Documento de propuesta entregado
5. **Negociación** — En proceso de cierre
6. **Cerrado ganado** — Cliente firmado
7. **Cerrado perdido** — Oportunidad descartada

**Componentes**:
- `PipelineBoard` — Vista Kanban del pipeline (arrastrar y soltar)
- `LeadCard` — Tarjeta de lead con datos clave
- `LeadDetail` — Vista detallada del lead con historial
- `LeadForm` — Formulario de creación/edición de lead
- `PipelineStats` — Métricas del pipeline (conversión, valor, etc.)
- `FollowUpReminder` — Sistema de recordatorios de seguimiento

**Modelo de datos**:
```typescript
interface Lead {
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
  notes: string[];
  followUpDate?: string;
  createdAt: string;
  updatedAt: string;
  location?: string;
}
```

---

### MÓDULO 6: DASHBOARD DE MÉTRICAS

**Descripción**: Panel de control con visión general del negocio del consultor.

**Métricas a mostrar**:
- Total de leads por sector (gráfico de barras)
- Tasa de conversión por sector (gráfico comparativo)
- Facturación potencial del pipeline
- Leads por estado del pipeline (funnel)
- Sectores con mayor potencial (ranking)
- Actividad reciente (timeline)
- Recordatorios de seguimiento pendientes

**Componentes**:
- `DashboardPage` — Página principal con grid de widgets
- `SectorDistributionChart` — Distribución de leads por sector
- `ConversionFunnel` — Embudo de conversión
- `RevenueProjection` — Proyección de ingresos
- `ActivityFeed` — Feed de actividad reciente
- `TopSectorsRanking` — Ranking de sectores por conversión
- `PendingFollowUps` — Lista de seguimientos pendientes

---

## 4. DATOS DE SECTORES

Los datos completos de los 17 sectores están en el archivo `data/sectors-data.json`.

Cada sector contiene:
- `id`: Identificador numérico (1-17)
- `nombre`: Nombre del sector
- `color`: Color hexadecimal identificativo
- `icono`: Emoji o código de icono
- `subsectores`: Array de strings con todos los subsectores
- `procesosActuales`: Array de strings — cómo trabajan hoy (para el diagnóstico)
- `necesidades`: Array de strings — qué les falta (para identificar brechas)
- `solucionesIA`: Array de strings — qué podemos ofrecerles (catálogo de soluciones)
- `kpis`: Array de strings — métricas clave para medir impacto

**IMPORTANTE**: Estos datos son la columna vertebral de toda la aplicación. Cada módulo los consume de forma diferente:
- Módulo 1 usa `id`, `nombre`, `color`, `subsectores`
- Módulo 2 usa `procesosActuales`, `necesidades` para generar preguntas
- Módulo 3 usa `solucionesIA`, `kpis` para el catálogo
- Módulo 4 usa todo para generar la propuesta
- Módulo 5 usa `id`, `nombre` para clasificar leads

---

## 5. DISEÑO Y UX

### Identidad visual
- **Colores primarios**: Azul oscuro (#1B4F72) + Azul medio (#2E86C1)
- **Color de acento**: Rojo (#E74C3C) para CTAs y alertas
- **Fondo**: Blanco (#FFFFFF) con cards en gris muy claro (#F8F9FA)
- **Texto**: Gris oscuro (#2C3E50)
- **Cada sector tiene su propio color** (definido en sectors-data.json)

### Tipografía
- **Títulos**: Font bold, moderna, con carácter (NO usar Inter, Arial ni Roboto)
- **Cuerpo**: Font legible, profesional
- **Números/datos**: Font monospace para alineación

### Principios UX
- **Mobile first**: Diseñar primero para móvil, luego adaptar a desktop
- **Mínimos toques**: El consultor está en reunión, necesita rapidez
- **Feedback visual**: Animaciones suaves, indicadores de progreso
- **Offline capable**: Los datos de sectores se cachean localmente
- **Modo oscuro**: Incluir toggle de tema claro/oscuro

### Navegación
- **Móvil**: Tab bar inferior con 5 tabs (Sectores, Diagnóstico, Soluciones, Pipeline, Dashboard)
- **Web**: Sidebar lateral izquierda colapsable + área de contenido principal

---

## 6. MODELO DE DATOS (BASE DE DATOS)

### Tablas en Supabase

```sql
-- Sectores (se carga desde sectors-data.json, inmutable)
CREATE TABLE sectors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  icon TEXT,
  subsectors JSONB NOT NULL,
  current_processes JSONB NOT NULL,
  needs JSONB NOT NULL,
  ai_solutions JSONB NOT NULL,
  kpis JSONB NOT NULL
);

-- Leads / Contactos
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  business_name TEXT NOT NULL,
  contact_name TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  sector_id INTEGER REFERENCES sectors(id),
  subsector TEXT,
  status TEXT DEFAULT 'prospect',
  estimated_value DECIMAL(10,2),
  location TEXT,
  notes JSONB DEFAULT '[]',
  follow_up_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Diagnósticos
CREATE TABLE diagnostics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  sector_id INTEGER REFERENCES sectors(id),
  subsector TEXT,
  overall_score INTEGER,
  maturity_level TEXT,
  category_scores JSONB,
  detected_needs JSONB,
  recommended_solutions JSONB,
  estimated_roi JSONB,
  answers JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Propuestas generadas
CREATE TABLE proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  diagnostic_id UUID REFERENCES diagnostics(id),
  title TEXT,
  content JSONB,
  ai_generated_texts JSONB,
  selected_solutions JSONB,
  total_value DECIMAL(10,2),
  status TEXT DEFAULT 'draft',
  sent_at TIMESTAMPTZ,
  file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Soluciones (catálogo expandible)
CREATE TABLE solutions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sector_ids INTEGER[],
  name TEXT NOT NULL,
  description TEXT,
  benefit TEXT,
  impact_kpi TEXT,
  complexity TEXT,
  estimated_cost TEXT,
  implementation_time TEXT,
  category TEXT,
  priority TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 7. ORDEN DE CONSTRUCCIÓN (ROADMAP DE DESARROLLO)

### FASE 1 — Fundación (EMPEZAR AQUÍ)
**Prioridad: CRÍTICA**

1. Inicializar proyecto con Vite + React + TypeScript + Tailwind
2. Cargar `sectors-data.json` como datos base
3. Construir `SectorGrid` y `SubsectorSelector`
4. Construir `DiagnosticWizard` con cuestionario genérico
5. Implementar cálculo de score y `MaturityRadar`
6. Generar informe de diagnóstico básico en pantalla

### FASE 2 — Generación de valor
**Prioridad: ALTA**

7. Integrar API de Anthropic para generación de textos de propuesta
8. Construir `ProposalBuilder` con vista previa
9. Implementar exportación a Word (.docx) con docx-js
10. Implementar exportación a PDF
11. Añadir compartir por email/WhatsApp

### FASE 3 — CRM y Pipeline
**Prioridad: ALTA**

12. Configurar Supabase (auth + database)
13. Construir `PipelineBoard` (Kanban)
14. CRUD de leads con formulario
15. Vincular diagnósticos y propuestas a leads
16. Sistema de recordatorios de seguimiento

### FASE 4 — Dashboard y Métricas
**Prioridad: MEDIA**

17. Construir página de Dashboard con Recharts
18. Métricas de pipeline y conversión
19. Ranking de sectores por rendimiento
20. Feed de actividad

### FASE 5 — App Móvil
**Prioridad: MEDIA**

21. Inicializar proyecto Expo (React Native)
22. Adaptar componentes compartidos para móvil
23. Implementar navegación con React Navigation
24. Optimizar UX para uso en reuniones (modo rápido)

### FASE 6 — Refinamiento
**Prioridad: BAJA**

25. Modo offline (cachear sectores y diagnósticos)
26. Tema oscuro
27. Personalización de marca (logo, colores del consultor)
28. Multiidioma (español, catalán, inglés)

---

## 8. INSTRUCCIONES ESPECÍFICAS PARA LA IA

### Uso de modelos por tarea

| Tarea | Modelo | Razón |
|-------|--------|-------|
| Generación de propuestas comerciales | claude-sonnet-4-20250514 | Velocidad para generar en tiempo real |
| Análisis complejo de diagnóstico | claude-sonnet-4-20250514 | Balance velocidad/calidad |
| Generación de roadmaps detallados | claude-sonnet-4-20250514 | Calidad de razonamiento |
| Chat con el usuario sobre un sector | claude-sonnet-4-20250514 | Velocidad conversacional |
| Textos de marketing y persuasión | claude-sonnet-4-20250514 | Creatividad + velocidad |

### Prompts clave por módulo

**Prompt de diagnóstico** (genera preguntas específicas por sector):
```
Eres un consultor experto en transformación digital para el sector [SECTOR].
Basándote en estos procesos actuales del sector: [PROCESOS_ACTUALES]
Y estas necesidades conocidas: [NECESIDADES]

Genera 12 preguntas de diagnóstico con 4 opciones cada una (scoring 0-3).
Las preguntas deben evaluar: gestión operativa, digitalización, CRM, comunicación, 
análisis de datos, automatización, presencia digital, marketing, finanzas y uso de IA.

Responde SOLO en JSON.
```

**Prompt de propuesta** (genera textos persuasivos):
```
Eres un consultor senior de transformación digital. Genera una propuesta comercial 
para un negocio del sector [SECTOR] con score de madurez [SCORE]/100.

Necesidades detectadas: [NECESIDADES]
Soluciones propuestas: [SOLUCIONES]

Genera textos persuasivos, profesionales y específicos para este sector.
Incluye datos concretos de mejora (%, horas ahorradas, ROI estimado).
El tono debe ser profesional pero cercano, nunca genérico.

Responde SOLO en JSON.
```

---

## 9. REGLAS DE NEGOCIO

1. **Scoring de madurez**: 0-20 Crítico, 21-40 Básico, 41-60 En desarrollo, 61-80 Avanzado, 81-100 Líder digital
2. **Prioridad de soluciones**: Las soluciones se priorizan según el score — un negocio con score bajo recibe soluciones básicas primero
3. **ROI estimado**: Calcular basándose en sector (ej: hostelería ahorra ~25.000€/año con digitalización básica)
4. **Límite de propuesta gratuita**: El diagnóstico siempre es gratuito, la propuesta detallada puede tener coste
5. **Datos del consultor**: La app debe permitir personalizar nombre, empresa y logo del consultor que genera las propuestas

---

## 10. ARCHIVOS INCLUIDOS EN ESTE PROYECTO

| Archivo | Descripción |
|---------|-------------|
| `PROJECT_BRIEF.md` | Este archivo — especificación completa |
| `CLAUDE.md` | Configuración de Claude Code |
| `data/sectors-data.json` | Datos de los 17 sectores (182 subsectores, 154 soluciones IA) |
| `docs/COMMANDS.md` | Comandos de referencia para Claude Code |

---

## NOTAS FINALES

- Este proyecto es ambicioso pero modular. Cada módulo es independiente y funcional por sí solo.
- La FASE 1 es lo mínimo para salir a probar con clientes reales.
- Los datos de sectores son la base de todo. Si se mejoran los datos, mejora toda la app.
- La IA no es decorativa: es el motor que diferencia esta herramienta de un simple formulario.
