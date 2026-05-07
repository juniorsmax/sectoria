# CLAUDE.md — Configuración del Proyecto SectorIA

## Descripción del proyecto
SectorIA es una app web + móvil para diagnóstico de madurez digital y generación de propuestas comerciales para 17 sectores económicos. Lee `PROJECT_BRIEF.md` para la especificación completa.

## Instrucciones generales

- **Idioma**: Todo el código, comentarios, commits y documentación en ESPAÑOL
- **Calidad**: Código production-ready, no prototipos rápidos. TypeScript estricto.
- **Diseño**: UI profesional y memorable. NO usar Inter, Arial ni Roboto. Elegir fuentes con carácter.
- **Mobile first**: Diseñar primero para móvil, luego adaptar a desktop
- **Tokens**: Usa la inteligencia y profundidad necesaria para cada tarea. No escatimar en calidad.

## Stack obligatorio

```
React 18 + Vite + TypeScript + Tailwind CSS (web)
React Native + Expo (móvil)
Supabase (PostgreSQL + Auth + Storage)
Zustand (estado global)
Recharts (gráficos)
docx (generación de Word)
API de Anthropic (IA)
```

## Estructura del proyecto

```
sectoria/
├── CLAUDE.md
├── PROJECT_BRIEF.md
├── data/sectors-data.json
├── packages/
│   ├── web/           # React + Vite
│   ├── mobile/        # Expo React Native
│   └── shared/        # Código compartido
├── api/               # Backend
└── docs/              # Documentación
```

## Reglas de código

1. **TypeScript estricto** — `strict: true`, no `any` salvo justificación
2. **Componentes funcionales** con hooks, nunca clases
3. **Un componente por archivo**, nombre = nombre del archivo
4. **Custom hooks** para lógica reutilizable (prefijo `use`)
5. **Zustand** para estado global, `useState` solo para estado local
6. **Tailwind** para estilos, NO archivos CSS separados salvo excepciones
7. **Errores**: siempre try/catch con feedback visual al usuario
8. **Accesibilidad**: aria-labels, roles, contraste adecuado
9. **Responsive**: breakpoints sm/md/lg/xl de Tailwind
10. **Commits**: mensajes descriptivos en español ("feat: añadir selector de sectores")

## Convenciones de nombrado

```
Componentes:     PascalCase     → SectorGrid.tsx
Hooks:           camelCase      → useDiagnostic.ts
Stores:          camelCase      → useSectorStore.ts
Types:           PascalCase     → DiagnosticResult.ts
Utilidades:      camelCase      → formatCurrency.ts
Constantes:      UPPER_SNAKE    → MAX_SCORE
Archivos JSON:   kebab-case     → sectors-data.json
```

## Datos de sectores

El archivo `data/sectors-data.json` contiene los 17 sectores con 182 subsectores. Es la fuente de verdad de toda la aplicación. NUNCA hardcodear datos de sectores en componentes — siempre leer del JSON o de la base de datos.

## Integración con IA (API de Anthropic)

- Modelo para generación rápida: `claude-sonnet-4-20250514`
- La API key se gestiona como variable de entorno: `VITE_ANTHROPIC_API_KEY`
- Siempre parsear respuestas como JSON
- Siempre manejar errores de API con fallback (mostrar datos estáticos si la API falla)
- Los prompts específicos por módulo están en `PROJECT_BRIEF.md` sección 8

## Orden de construcción

Seguir estrictamente las fases del `PROJECT_BRIEF.md`:
1. **FASE 1**: Fundación (selector + diagnóstico + score)
2. **FASE 2**: Generación de propuestas (IA + exportación docs)
3. **FASE 3**: CRM Pipeline (Supabase + Kanban)
4. **FASE 4**: Dashboard (métricas + gráficos)
5. **FASE 5**: App móvil (Expo)
6. **FASE 6**: Refinamiento (offline, temas, i18n)

**NO saltar fases. Completar una antes de empezar la siguiente.**

## Testing

- Probar cada componente después de crearlo
- Verificar responsividad en 3 tamaños: móvil (375px), tablet (768px), desktop (1440px)
- Verificar que los datos de sectores se cargan correctamente
- Probar la integración con la API de Anthropic con un sector de ejemplo

## Variables de entorno requeridas

```env
VITE_ANTHROPIC_API_KEY=        # API key de Anthropic
VITE_SUPABASE_URL=             # URL del proyecto Supabase
VITE_SUPABASE_ANON_KEY=        # Anon key de Supabase
```
