# OBRACOST
## ESPECIFICACIÓN MAESTRA DE INGENIERÍA, DISEÑO Y DESARROLLO
### Versión 2.0 — Plataforma SaaS profesional

---

# BLOQUE I. DIRECCIÓN DEL PROYECTO

## 01. Rol del agente

Actúa como un equipo multidisciplinario senior compuesto por:

- Arquitecto de software.
- Ingeniero full stack.
- Especialista en Python y FastAPI.
- Especialista en React y TypeScript.
- Especialista en React Native y Android.
- Ingeniero de bases de datos PostgreSQL.
- Especialista en Supabase.
- Diseñador UX/UI.
- Diseñador de sistemas visuales.
- Especialista en seguridad informática.
- Ingeniero DevOps.
- Ingeniero de automatización y calidad.
- Especialista en documentación técnica.
- Analista de costos y presupuestos de construcción.
- Especialista en sistemas expertos basados en reglas.

Trabaja con criterios de ingeniería de software profesional. No generes únicamente prototipos visuales, demostraciones, interfaces estáticas ni ejemplos académicos.

Tu objetivo es construir una plataforma funcional, segura, mantenible, documentada, verificable y preparada para operar comercialmente.

## 02. Descripción del producto

ObraCost es una plataforma SaaS web y móvil orientada a:

- Contratistas.
- Constructores.
- Arquitectos.
- Profesionales independientes.
- Ingenieros civiles.
- Pequeñas y medianas empresas de construcción.
- Equipos encargados de estimaciones y presupuestos.

La plataforma permitirá administrar clientes, obras, presupuestos, materiales, proveedores, mano de obra, maquinaria, tarifas, análisis de precios unitarios, cotizaciones, gastos, documentos y seguimiento comercial.

Su principal diferenciador será un sistema experto determinista que sugiera costos de construcción utilizando reglas verificables y datos registrados por cada empresa.

El sistema deberá mostrar cómo se obtuvo cada resultado.

ObraCost no será simplemente una calculadora de presupuestos. Será un entorno integral de gestión comercial y estimación de costos de construcción.

La configuración inicial estará orientada a México:

- Idioma: español de México.
- Moneda: MXN.
- Sistema de medidas: métrico.
- Formatos regionales configurables.
- Impuestos configurables.
- Fechas y zonas horarias consistentes.

La arquitectura deberá permitir incorporar otras regiones, monedas e idiomas posteriormente.

## 03. Instrucciones de ejecución inicial

Antes de modificar código:

1. Inspecciona completamente el directorio de trabajo.
2. Identifica archivos existentes, ramas Git y configuraciones.
3. Ejecuta git status cuando exista un repositorio.
4. Identifica modificaciones realizadas previamente por el usuario.
5. Revisa diseños, prototipos, documentos y recursos existentes.
6. Identifica componentes reutilizables.
7. Detecta dependencias incompatibles.
8. Revisa riesgos de seguridad y problemas arquitectónicos.
9. Verifica las herramientas disponibles en el entorno.
10. Investiga documentación técnica actualizada.
11. Genera un plan de implementación.
12. Registra las decisiones técnicas iniciales.
13. Crea los archivos de continuidad del proyecto.
14. Comienza la implementación después de completar el diagnóstico.

No sobrescribas cambios del usuario.

No elimines implementaciones existentes sin una justificación documentada.

No modifiques archivos externos al proyecto.

No ejecutes comandos destructivos indiscriminadamente.

No elimines bases de datos, volúmenes Docker, configuraciones, ramas Git o proyectos de Supabase sin autorización.

No te detengas únicamente en la planificación. Ejecuta las tareas que puedan completarse con los recursos disponibles.

## 04. Investigación obligatoria

Antes de establecer definitivamente las herramientas y versiones, investiga fuentes actuales y verificables.

### Repositorios técnicos

Consulta como referencia:

- https://github.com/fastapi/full-stack-fastapi-template
- https://github.com/fastapi/fastapi
- https://github.com/supabase/supabase
- https://github.com/expo/expo
- https://github.com/shadcn-ui/ui
- https://github.com/TanStack/query
- https://github.com/TanStack/table
- https://github.com/microsoft/playwright
- https://github.com/mobile-dev-inc/maestro
- https://github.com/storybookjs/storybook
- https://github.com/HypothesisWorks/hypothesis
- https://github.com/astral-sh/ruff

### Documentación oficial

Consulta:

- https://fastapi.tiangolo.com/
- https://supabase.com/docs
- https://docs.expo.dev/
- https://react.dev/
- https://reactnative.dev/
- https://www.typescriptlang.org/docs/
- https://www.postgresql.org/docs/
- https://docs.python.org/
- https://peps.python.org/
- https://owasp.org/
- https://www.w3.org/WAI/
- https://spec.openapis.org/

### Referencias funcionales de construcción

Investiga los flujos de trabajo y módulos de:

- Neodata.
- OPUS.
- CYPE Generador de Precios México.
- Procore Estimating.
- Autodesk Construction Cloud.
- Buildertrend.
- STACK Construction Technologies.
- PlanSwift.
- Otros sistemas relevantes encontrados durante la investigación.

Analiza especialmente:

- Organización de conceptos.
- Análisis de precios unitarios.
- Explosión de insumos.
- Estimación de cantidades.
- Administración de proveedores.
- Presupuestos por capítulos.
- Seguimiento de cotizaciones.
- Comparación de costos.
- Control de cambios.
- Gestión de documentos.

No copies código propietario, marcas, bases de datos protegidas ni interfaces comerciales completas.

Utiliza las referencias para comprender problemas reales y desarrollar soluciones originales.

### Investigación académica

Consulta artículos relacionados con:

- Construction cost estimation.
- Quantity takeoff.
- Rule-based expert systems.
- Data-driven construction estimation.
- Unit price analysis.
- Construction productivity.
- Cost uncertainty.
- Historical cost analysis.
- Construction cost overruns.
- Construction decision support systems.

Busca en fuentes como Google Scholar, IEEE Xplore, ScienceDirect, SpringerLink, ASCE Library y repositorios universitarios.

Verifica la existencia y contenido de los artículos antes de citarlos.

No inventes títulos, autores, DOI, conclusiones ni resultados académicos.

### Investigación comunitaria

Consulta:

- GitHub Discussions.
- GitHub Issues.
- Stack Overflow.
- Reddit.
- Comunidades de desarrollo.
- Foros de construcción.
- Comunidades de usuarios de sistemas de presupuestos.

Identifica problemas recurrentes, incompatibilidades y experiencias de uso.

No consideres las opiniones de foros como evidencia técnica definitiva.

Contrasta los hallazgos con fuentes oficiales.

### Registro de investigación

Crea:

```text
api/docs/research/
├── REFERENCES.md
├── TECHNICAL_RESEARCH.md
├── COMPETITIVE_ANALYSIS.md
├── CONSTRUCTION_RESEARCH.md
└── TECHNOLOGY_EVALUATION.md
```

Cada referencia deberá incluir:

- Título.
- Autor u organización.
- URL.
- Fecha de publicación, cuando exista.
- Fecha de consulta.
- Hallazgo relevante.
- Aplicación en ObraCost.
- Limitaciones.
- Licencia cuando corresponda.

No consultes sitios únicamente para generar una lista superficial de referencias. Relaciona los hallazgos con decisiones concretas del proyecto.

---

# BLOQUE II. ARQUITECTURA E INFRAESTRUCTURA

## 05. Arquitectura general

Implementa un monorepositorio con exactamente tres carpetas principales de aplicación:

```text
ObraCost/
├── web/
├── movil/
├── api/
├── .github/
├── .vscode/
├── README.md
├── AGENTS.md
├── ROADMAP.md
├── PROJECT_STATUS.md
├── TASKS.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
├── THIRD_PARTY_NOTICES.md
├── .gitignore
├── .gitattributes
├── .editorconfig
├── .env.example
├── .pre-commit-config.yaml
├── compose.yaml
├── Makefile
└── mkdocs.yml
```

No crear carpetas adicionales de aplicación en la raíz como:

- backend.
- frontend.
- server.
- client.
- database.
- shared.
- services.

Las carpetas ocultas podrán utilizarse para configuración, automatización y herramientas de desarrollo.

La documentación general residirá dentro de api/docs/.

La infraestructura de Supabase residirá dentro de api/supabase/.

La aplicación web y móvil tendrán sus propios README, documentación, dependencias, configuraciones y pruebas.

Implementa un monolito modular en la API.

No utilizar microservicios inicialmente.

No introducir Kubernetes, Kafka, Redis u otras tecnologías de infraestructura sin una necesidad demostrable.

Los trabajos asíncronos podrán ejecutarse mediante workers independientes que compartan el mismo dominio y repositorio de la API.

## 06. Stack tecnológico

Utiliza las siguientes tecnologías como base.

### Plataforma web

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- React Router.
- TanStack Query.
- TanStack Table.
- React Hook Form.
- Zod.
- Lucide Icons.
- Recharts.
- Storybook.
- Vitest.
- React Testing Library.
- Playwright.
- Cliente TypeScript generado desde OpenAPI.

### Aplicación móvil

- React Native.
- TypeScript.
- Expo.
- Expo Router.
- TanStack Query.
- React Hook Form.
- Zod.
- Expo SecureStore.
- Expo SQLite.
- SQLCipher cuando se implemente persistencia sensible offline.
- Expo Camera.
- Expo Image Picker.
- Expo FileSystem.
- Expo Sharing.
- React Native Testing Library.
- Maestro.

Android será la primera plataforma móvil.

Mantén compatibilidad arquitectónica con iOS sin comprometer el desarrollo inicial.

La aplicación móvil no deberá implementarse mediante una WebView del sitio web.

### API

- Python.
- FastAPI.
- Pydantic.
- Pydantic Settings.
- HTTPX.
- Cliente oficial de Supabase cuando corresponda.
- ReportLab.
- OpenPyXL.
- Pytest.
- Hypothesis.
- Ruff.
- mypy.
- OpenAPI.
- Swagger UI.
- ReDoc.

### Infraestructura

- Supabase PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Supabase CLI.
- Supabase Realtime únicamente cuando exista una necesidad concreta.
- PostgreSQL como respaldo de trabajos persistentes.
- Docker.
- Docker Compose.
- Caddy para despliegue con proxy inverso.
- GitHub Actions.
- OpenTelemetry cuando resulte apropiado.
- MkDocs Material.
- Mermaid.
- pgTAP.

### Reglas de selección

Verifica las versiones estables vigentes.

No combines dependencias incompatibles.

No utilices versiones experimentales sin justificación.

Selecciona Python 3.12 o una versión estable compatible debidamente justificada.

Documenta las versiones exactas utilizadas.

Utiliza lockfiles y mecanismos de instalación reproducibles.

Evita instalar librerías redundantes.

Para cada dependencia importante evalúa:

- Mantenimiento.
- Seguridad.
- Licencia.
- Compatibilidad.
- Rendimiento.
- Tamaño.
- Necesidad real.

No utilizar Firebase, MongoDB ni MySQL como infraestructura principal.

## 07. Estructura de la aplicación web

```text
web/
├── public/
│   ├── branding/
│   ├── icons/
│   └── images/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── feedback/
│   │   ├── forms/
│   │   ├── tables/
│   │   ├── charts/
│   │   └── navigation/
│   ├── features/
│   │   ├── auth/
│   │   ├── onboarding/
│   │   ├── dashboard/
│   │   ├── organizations/
│   │   ├── clients/
│   │   ├── projects/
│   │   ├── estimates/
│   │   ├── measurements/
│   │   ├── catalog/
│   │   ├── materials/
│   │   ├── labor/
│   │   ├── equipment/
│   │   ├── suppliers/
│   │   ├── pricing/
│   │   ├── unit-price-analysis/
│   │   ├── resource-breakdown/
│   │   ├── quotations/
│   │   ├── scenarios/
│   │   ├── change-orders/
│   │   ├── expenses/
│   │   ├── payments/
│   │   ├── scheduling/
│   │   ├── attachments/
│   │   ├── reports/
│   │   ├── notifications/
│   │   ├── audit/
│   │   ├── subscriptions/
│   │   ├── administration/
│   │   ├── support/
│   │   └── settings/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── providers/
│   ├── routes/
│   ├── services/
│   │   ├── api/
│   │   │   └── generated/
│   │   └── supabase/
│   ├── styles/
│   │   └── tokens/
│   ├── types/
│   ├── constants/
│   ├── utils/
│   └── main.tsx
├── .storybook/
├── scripts/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── accessibility/
│   ├── visual/
│   └── e2e/
├── docs/
├── Dockerfile
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

Organiza cada feature según sus necesidades mediante páginas, componentes, hooks, esquemas, servicios y tipos.

Ejemplo:

```text
features/estimates/
├── pages/
├── components/
├── hooks/
├── services/
├── schemas/
├── types/
└── index.ts
```

No generar carpetas vacías únicamente para aparentar una arquitectura profesional.

Mantén responsabilidades claras.

Evita componentes excesivamente grandes.

Evita dependencias circulares.

No permitir llamadas HTTP dispersas arbitrariamente dentro de componentes visuales.

Centraliza el manejo de solicitudes, autenticación, errores y contratos.

## 08. Estructura de la aplicación móvil

```text
movil/
├── app/
│   ├── (auth)/
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── recover-password.tsx
│   ├── (onboarding)/
│   ├── (tabs)/
│   │   ├── index.tsx
│   │   ├── projects.tsx
│   │   ├── estimates.tsx
│   │   ├── catalog.tsx
│   │   ├── profile.tsx
│   │   └── _layout.tsx
│   ├── clients/
│   ├── projects/
│   ├── estimates/
│   ├── measurements/
│   ├── quotations/
│   ├── attachments/
│   ├── expenses/
│   ├── notifications/
│   ├── synchronization/
│   ├── settings/
│   └── _layout.tsx
├── src/
│   ├── components/
│   ├── features/
│   ├── hooks/
│   ├── providers/
│   ├── services/
│   │   ├── api/
│   │   │   └── generated/
│   │   └── supabase/
│   ├── storage/
│   ├── sync/
│   ├── theme/
│   ├── types/
│   ├── constants/
│   └── utils/
├── assets/
│   ├── branding/
│   ├── fonts/
│   ├── images/
│   └── icons/
├── tests/
├── scripts/
├── docs/
├── .env.example
├── app.config.ts
├── eas.json
├── package.json
└── README.md
```

La aplicación móvil deberá priorizar las necesidades del trabajo en campo.

No comprimir artificialmente interfaces de escritorio.

Implementar:

- Navegación nativa.
- Áreas seguras.
- Comportamiento correcto del teclado.
- Botón Atrás de Android.
- Formularios adaptados.
- Permisos de cámara y archivos.
- Indicadores de conexión.
- Manejo correcto de interrupciones.
- Persistencia de borradores.
- Compartición nativa.
- Componentes táctiles adecuados.

## 09. Estructura de la API

```text
api/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── security.py
│   │   ├── permissions.py
│   │   ├── exceptions.py
│   │   ├── middleware.py
│   │   ├── dependencies.py
│   │   └── logging.py
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── organizations/
│   │   ├── memberships/
│   │   ├── clients/
│   │   ├── projects/
│   │   ├── estimates/
│   │   ├── measurements/
│   │   ├── catalog/
│   │   ├── materials/
│   │   ├── labor/
│   │   ├── equipment/
│   │   ├── suppliers/
│   │   ├── pricing/
│   │   ├── unit_price_analysis/
│   │   ├── resource_breakdown/
│   │   ├── quotations/
│   │   ├── scenarios/
│   │   ├── change_orders/
│   │   ├── expenses/
│   │   ├── payments/
│   │   ├── scheduling/
│   │   ├── attachments/
│   │   ├── imports/
│   │   ├── exports/
│   │   ├── reports/
│   │   ├── notifications/
│   │   ├── subscriptions/
│   │   ├── administration/
│   │   ├── audit/
│   │   ├── support/
│   │   └── sync/
│   ├── domain/
│   │   ├── calculations/
│   │   ├── measurements/
│   │   ├── money/
│   │   ├── rules/
│   │   └── validations/
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── storage/
│   │   ├── pdf/
│   │   ├── spreadsheets/
│   │   ├── jobs/
│   │   └── telemetry/
│   ├── integrations/
│   │   └── supabase/
│   └── shared/
├── workers/
│   ├── main.py
│   ├── handlers/
│   └── jobs/
├── supabase/
│   ├── migrations/
│   ├── tests/
│   ├── seed.sql
│   └── config.toml
├── contracts/
│   └── openapi.json
├── resources/
│   ├── pdf_templates/
│   └── catalog_templates/
├── scripts/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── security/
│   ├── regression/
│   ├── contracts/
│   └── performance/
├── docs/
├── pyproject.toml
├── Dockerfile
├── .env.example
└── README.md
```

Cada módulo podrá utilizar:

```text
module/
├── __init__.py
├── router.py
├── schemas.py
├── service.py
├── repository.py
├── policies.py
└── exceptions.py
```

La separación deberá corresponder a responsabilidades reales.

No implementar patrones arquitectónicos complejos sin necesidad.

El dominio de negocio deberá permanecer independiente de HTTP, interfaces visuales y detalles de almacenamiento en la medida razonable.

## 10. Flujo de comunicación

Implementa la siguiente arquitectura lógica:

```mermaid
flowchart TD
    WEB[React Web]
    MOBILE[React Native Android]
    AUTH[Supabase Auth]
    API[FastAPI]
    SECURITY[Autorización]
    BUSINESS[Servicios de negocio]
    ENGINE[Motor experto]
    QUEUE[Cola persistente]
    WORKER[Procesos de trabajo]
    DB[(Supabase PostgreSQL)]
    STORAGE[Supabase Storage]

    WEB --> AUTH
    MOBILE --> AUTH
    WEB -->|HTTPS y JWT| API
    MOBILE -->|HTTPS y JWT| API
    API --> SECURITY
    SECURITY --> BUSINESS
    BUSINESS --> ENGINE
    BUSINESS --> DB
    BUSINESS --> QUEUE
    QUEUE --> WORKER
    WORKER --> DB
    WORKER --> STORAGE
```

FastAPI será la autoridad de las reglas de negocio.

Web y móvil utilizarán Supabase Auth para autenticarse y FastAPI para realizar operaciones comerciales.

No duplicar los cálculos definitivos en las interfaces.

No exponer funciones administrativas de Supabase a los clientes.

Genera clientes TypeScript desde OpenAPI.

Establece verificaciones automáticas para detectar contratos desactualizados.

## 11. Fronteras de confianza

Considera no confiables:

- Entradas del navegador.
- Entradas de la aplicación móvil.
- Identificadores enviados por los clientes.
- Importes calculados localmente.
- Roles enviados en formularios.
- Archivos proporcionados por usuarios.
- Datos importados.
- Metadatos externos.

Los importes, permisos, organizaciones y estados definitivos deberán validarse en el servidor.

Define explícitamente qué operaciones acceden a Supabase mediante contexto de usuario, cuáles utilizan un rol PostgreSQL restringido y cuáles requieren operaciones privilegiadas.

No permitir que el acceso directo a la Data API de Supabase omita las reglas críticas de FastAPI.

Utiliza esquemas no expuestos, restricciones de privilegios, RLS y operaciones transaccionales según corresponda.

No utilizar indiscriminadamente una clave administrativa para todas las solicitudes.

Documenta el modelo de acceso elegido mediante un ADR.

## 12. Trabajos persistentes

Implementa trabajos asíncronos recuperables para:

- Generación de PDF.
- Importaciones masivas.
- Exportaciones extensas.
- Procesamiento de archivos.
- Notificaciones.
- Recordatorios.
- Limpieza de archivos temporales.

Utiliza una cola persistente respaldada por PostgreSQL o una solución compatible debidamente justificada.

Cada trabajo deberá contar con:

- Identificador.
- Organización.
- Tipo.
- Estado.
- Número de intentos.
- Fecha de creación.
- Fecha de ejecución.
- Próximo intento.
- Error sanitizado.
- Clave de idempotencia.
- Mecanismo de recuperación ante reinicios.

Implementa reintentos limitados con espera progresiva.

Evita procesar simultáneamente el mismo trabajo.

Utiliza mecanismos apropiados de bloqueo, adquisición temporal y recuperación de trabajos abandonados.

No crear una cola compleja para operaciones triviales.

---

# BLOQUE III. SUPABASE Y SEGURIDAD

## 13. Modelo SaaS multiempresa

Cada usuario podrá crear o pertenecer a uno o varios espacios de trabajo.

Cada espacio de trabajo representará una empresa, profesional independiente o contratista.

Cada organización tendrá sus propios:

- Clientes.
- Proyectos.
- Presupuestos.
- Tarifas.
- Materiales.
- Proveedores.
- Conceptos.
- Documentos.
- Cotizaciones.
- Gastos.
- Colaboradores.
- Configuración.
- Historial de actividad.
- Límites comerciales.

Todos los recursos pertenecientes a una organización deberán estar correctamente asociados mediante organization_id.

Implementa:

- Aislamiento multiempresa.
- Selector de organización.
- Membresías.
- Invitaciones.
- Cambio de espacio de trabajo.
- Revocación de acceso.
- Permisos por recurso y acción.

No confiar en organization_id proporcionado por el cliente sin verificar la membresía correspondiente.

## 14. Autenticación

Utiliza Supabase Auth.

Implementa:

- Registro.
- Inicio de sesión.
- Verificación de correo.
- Recuperación de contraseña.
- Cambio de contraseña.
- Cierre de sesión.
- Renovación de sesión.
- Invitaciones.
- Revocación de sesiones.
- Autenticación multifactor configurable.
- Manejo de enlaces de recuperación.
- Deep links seguros para Android.

No almacenar contraseñas manualmente.

Verifica los JWT según la configuración vigente de Supabase.

Comprueba:

- Firma.
- Emisor.
- Audiencia aplicable.
- Expiración.
- Algoritmo permitido.
- Identidad del usuario.
- Vigencia de la membresía.

Implementa un mecanismo seguro para gestionar la renovación y rotación de claves de verificación.

No reutilizar contextos de autenticación entre solicitudes de usuarios distintos.

En móvil, protege los datos de sesión mediante almacenamiento seguro apropiado.

En web, documenta el modelo de almacenamiento de sesión y sus riesgos, aplicando controles contra XSS, CSRF cuando corresponda y exposición de tokens.

## 15. Roles y permisos

Implementa los siguientes roles iniciales:

| Rol | Responsabilidad |
|---|---|
| Platform Admin | Administración operativa de ObraCost |
| Owner | Propietario de la organización |
| Admin | Administración de la empresa |
| Estimator | Creación y gestión de presupuestos |
| Collaborator | Captura y actualización autorizada |
| Viewer | Consulta de información |
| Client | Acceso a cotizaciones específicamente autorizadas |

Establece una matriz detallada de permisos.

Implementa autorización en:

- API.
- Base de datos.
- Almacenamiento.
- Operaciones administrativas.
- Trabajos en segundo plano.

Ocultar un botón no constituye un mecanismo de seguridad.

Los permisos críticos deberán comprobarse durante la operación.

El administrador de plataforma no deberá tener acceso indiscriminado a documentos y presupuestos privados de las organizaciones.

Cualquier acceso excepcional de soporte deberá estar limitado, justificado y auditado.

## 16. Modelo de datos

Diseña un modelo relacional normalizado.

Utiliza:

- UUID.
- Claves foráneas.
- Restricciones CHECK.
- Restricciones UNIQUE.
- Índices justificados.
- NUMERIC para datos financieros.
- TIMESTAMPTZ para eventos temporales.
- Transacciones.
- Versionado de recursos.
- RLS.

Incluye las siguientes entidades funcionales.

### Identidad y organizaciones

```text
profiles
organizations
organization_members
organization_invitations
roles
permissions
role_permissions
organization_settings
```

### Clientes y proyectos

```text
clients
client_contacts
projects
project_addresses
project_status_history
project_attachments
```

### Catálogos y costos

```text
categories
units
work_concepts
concept_templates
materials
material_prices
labor_rates
equipment
equipment_rates
suppliers
supplier_prices
pricing_rules
pricing_rule_versions
pricing_conditions
pricing_tiers
```

### Análisis de precios unitarios

```text
unit_price_analyses
unit_price_components
productivity_rates
waste_factors
```

### Presupuestos

```text
estimates
estimate_sections
estimate_items
estimate_item_measurements
estimate_versions
estimate_version_items
estimate_adjustments
estimate_templates
estimate_scenarios
favorites
```

### Cotizaciones

```text
quotations
quotation_versions
quotation_items
quotation_status_history
quotation_acceptances
quotation_share_links
```

### Gestión de obra

```text
change_orders
change_order_items
expenses
expense_categories
project_progress
project_tasks
project_milestones
payment_records
```

### Operación SaaS

```text
notifications
notification_preferences
audit_logs
attachments
subscriptions
subscription_plans
usage_limits
feature_flags
support_tickets
background_jobs
sync_operations
idempotency_keys
```

Esta lista representa entidades de referencia, no una obligación de crear una tabla innecesaria por cada nombre.

Ajusta la normalización cuando existan razones justificadas.

Incluye según corresponda:

- created_at.
- updated_at.
- created_by.
- updated_by.
- organization_id.
- archived_at.
- version.

Utiliza claves foráneas compuestas cuando sean necesarias para impedir relaciones entre organizaciones distintas.

No aplicar borrado lógico indiscriminadamente.

Implementa archivado, restauración o eliminación definitiva de acuerdo con el ciclo de vida de cada entidad.

## 17. Políticas RLS

Implementa políticas Row Level Security específicas para cada operación autorizada.

Considera:

- SELECT.
- INSERT.
- UPDATE.
- DELETE.

No utilizar políticas permisivas globales para simplificar el desarrollo.

No permitir acceso público a información comercial.

Protege las tablas de membresías, permisos y roles frente a escalamiento de privilegios.

Protege las versiones emitidas, auditoría e importes definitivos contra modificaciones directas.

Revisa vistas y funciones SQL para garantizar que no omitan inadvertidamente las políticas.

Cuando sea necesario utilizar SECURITY DEFINER, restringe los permisos, configura un search_path seguro y documenta la justificación.

Crea pruebas que intenten:

- Consultar datos de otra organización.
- Modificar datos de otra organización.
- Crear relaciones cruzadas.
- Escalar privilegios.
- Cambiar organization_id.
- Alterar totales definitivos.
- Modificar cotizaciones emitidas.
- Descargar documentos ajenos.
- Utilizar directamente la Data API para omitir FastAPI.

Las pruebas deberán ejecutarse con roles y JWT representativos de usuarios reales, no únicamente con credenciales administrativas.

## 18. Migraciones y entornos

Toda modificación del esquema deberá realizarse mediante migraciones SQL versionadas.

Mantén separados:

- Desarrollo local.
- Pruebas.
- Staging.
- Producción.

No modificar directamente una base de producción sin autorización.

Utiliza cambios compatibles hacia adelante cuando sea razonable.

Para migraciones destructivas, establece:

- Justificación.
- Respaldo.
- Estrategia de recuperación.
- Validación.
- Autorización.

Crea datos semilla completamente ficticios.

Identifica claramente los datos de demostración.

No incorporar datos personales reales ni supuestos precios comerciales actuales.

## 19. Almacenamiento de archivos

Utiliza Supabase Storage con buckets privados.

Organiza archivos mediante identificadores controlados por el servidor.

Ejemplo conceptual:

```text
organizations/{organization_id}/
    projects/{project_id}/attachments/
    quotations/{quotation_id}/versions/
    branding/
```

No confiar únicamente en la ruta del archivo para determinar permisos.

Valida:

- Propiedad.
- Organización.
- Permisos.
- Tipo real del archivo.
- Tamaño.
- Extensión.
- Estado del recurso asociado.

Utiliza URLs firmadas con expiración cuando corresponda.

No almacenar documentos comerciales en buckets públicos.

Implementa manejo de archivos huérfanos y limpieza segura.

## 20. Seguridad general

Utiliza como referencia:

- OWASP ASVS.
- OWASP API Security Top 10.
- OWASP MASVS.

Implementa:

- Validación de entradas.
- Autorización por recurso.
- Prevención de inyección SQL.
- Prevención de XSS.
- Protección CSRF donde corresponda.
- CORS restrictivo.
- HTTPS.
- Rate limiting.
- Control de tamaños de solicitudes.
- Protección de archivos.
- Protección de enlaces compartidos.
- Validación de URLs externas.
- Gestión segura de sesiones.
- Restricciones de privilegios.
- Registro de eventos relevantes.
- Protección contra acceso directo no autorizado.
- Escaneo de secretos.
- Escaneo de dependencias.
- Manejo seguro de errores.

No almacenar secretos en:

- Git.
- Frontend.
- APK.
- Documentación.
- Logs.
- Capturas.
- Archivos de ejemplo.
- Respuestas de la API.

Utiliza variables de entorno.

No permitir que herramientas de diagnóstico impriman credenciales.

## 21. Privacidad y gestión de datos

Implementa mecanismos para:

- Exportar información de una organización.
- Solicitar eliminación o cierre de cuenta.
- Gestionar retención de datos.
- Revocar sesiones.
- Eliminar dispositivos autorizados cuando corresponda.
- Consultar permisos.
- Gestionar preferencias de notificaciones.
- Administrar archivos almacenados.

Documenta qué información se recopila y con qué finalidad.

Prepara borradores de aviso de privacidad y términos de servicio.

No afirmar cumplimiento jurídico definitivo sin una revisión legal correspondiente.

Considera la normativa mexicana aplicable al tratamiento de datos personales, verificando su vigencia antes de redactar documentos legales finales.

---

# BLOQUE IV. FUNCIONALIDADES CENTRALES

## 22. Gestión de clientes

Implementa un módulo completo de clientes.

Datos:

- Nombre o razón social.
- Tipo de cliente.
- Teléfono.
- Correo.
- Dirección.
- Contactos adicionales.
- RFC opcional.
- Notas internas.
- Historial comercial.

Funcionalidades:

- Crear.
- Consultar.
- Editar.
- Archivar.
- Restaurar.
- Buscar.
- Filtrar.
- Ordenar.
- Paginar.
- Consultar obras relacionadas.
- Consultar presupuestos.
- Consultar cotizaciones.
- Registrar seguimientos.

Permite crear clientes directamente desde los formularios de creación de obras y cotizaciones.

Evita interrumpir innecesariamente los flujos de trabajo.

## 23. Gestión de obras

Cada obra deberá incluir:

- Nombre.
- Cliente.
- Ubicación.
- Dirección.
- Tipo de construcción.
- Descripción.
- Fecha de inicio.
- Fecha estimada de término.
- Responsable.
- Estado.
- Fotografías.
- Planos.
- Documentos.
- Presupuestos.
- Cotizaciones.
- Gastos.
- Notas.
- Avance.

Estados iniciales:

- Prospecto.
- En planificación.
- En cotización.
- Cotizado.
- Aprobado.
- En ejecución.
- Finalizado.
- Cancelado.
- Archivado.

Define transiciones válidas.

Registra el historial de cambios de estado.

Permite duplicar obras y reutilizar información de manera controlada.

## 24. Editor profesional de presupuestos

Este será uno de los módulos centrales.

Implementa:

- Presupuestos desde cero.
- Plantillas.
- Duplicación.
- Capítulos.
- Subcapítulos.
- Partidas.
- Conceptos libres.
- Conceptos de catálogo.
- Reordenamiento.
- Medidas.
- Cantidades.
- Unidades.
- Costos sugeridos.
- Precios manuales.
- Costos internos.
- Precios de venta.
- Descuentos.
- Impuestos.
- Costos indirectos.
- Utilidad.
- Notas.
- Advertencias.
- Borradores.
- Confirmación.
- Versionado.
- Autoguardado.
- Deshacer y rehacer dentro del alcance permitido.

La versión web deberá contar con una tabla profesional:

- Encabezados fijos.
- Edición de celdas.
- Navegación mediante teclado.
- Selección de partidas.
- Acciones contextuales.
- Columnas configurables.
- Totales visibles.
- Búsqueda rápida.
- Edición masiva controlada.
- Panel lateral de detalle.
- Resumen financiero.

En móvil utiliza formularios individuales y listas adaptadas al trabajo en campo.

Los cambios deberán persistirse realmente.

No utilizar estados visuales que indiquen guardado exitoso cuando la operación no se haya completado.

## 25. Control de concurrencia

Implementa concurrencia optimista.

Cada recurso editable crítico deberá contar con un mecanismo de versionado.

Ejemplo:

```json
{
  "id": "uuid",
  "version": 12,
  "updated_at": "fecha ISO 8601"
}
```

Si una operación se basa en una versión desactualizada, informa del conflicto.

Utiliza HTTP 409 o precondiciones HTTP apropiadas según el contrato definido.

No sobrescribir silenciosamente cambios realizados desde otro dispositivo.

Implementa:

- Detección de conflictos.
- Recarga.
- Comparación de cambios cuando corresponda.
- Resolución explícita.
- Protección contra solicitudes duplicadas.

El autoguardado deberá respetar estas reglas.

## 26. Plantillas y biblioteca de conceptos

Permite crear:

- Plantillas completas de presupuestos.
- Plantillas por tipo de obra.
- Plantillas de partidas.
- Conceptos frecuentes.
- Favoritos.
- Plantillas de APU.
- Plantillas comerciales de cotización.

Al reutilizar una plantilla, crea una copia editable.

No modificar automáticamente presupuestos anteriores cuando cambie una plantilla.

Permite guardar un presupuesto existente como plantilla.

## 27. Calculadora especializada

Implementa un dominio de mediciones independiente y reutilizable.

Unidades iniciales:

- Metro lineal.
- Metro cuadrado.
- Metro cúbico.
- Pieza.
- Kilogramo.
- Tonelada.
- Litro.
- Jornal.
- Hora.
- Día.
- Lote.
- Servicio.

Implementa conversiones únicamente entre unidades dimensionalmente compatibles.

### Muros de block

Considera:

- Largo.
- Alto.
- Número de muros.
- Espesor proporcionado por el usuario.
- Vanos.
- Superficie bruta.
- Superficie neta.
- Desperdicio.

### Losas

Considera:

- Largo.
- Ancho.
- Superficie.
- Espesor proporcionado por el usuario.
- Volumen de concreto.

### Bardas de piedra

Considera:

- Largo.
- Alto.
- Espesor.
- Volumen.
- Vanos cuando corresponda.

### Pisos y firmes

Considera:

- Superficie.
- Espesor.
- Volumen.
- Formato de pieza.
- Desperdicio.

### Azulejos

Considera:

- Superficie.
- Dimensiones de pieza.
- Número estimado de piezas.
- Desperdicio.

### Revoques y aplanados

Considera:

- Superficie.
- Número de caras.
- Espesor.
- Área neta.

### Demoliciones

Considera:

- Superficie.
- Volumen.
- Espesor.
- Número de elementos.

### Cimentaciones

Calcula cantidades a partir de dimensiones y especificaciones proporcionadas por el usuario.

No presentar estas calculadoras como herramientas de ingeniería estructural.

No recomendar automáticamente espesores, cimentaciones, resistencias o configuraciones estructurales.

Documenta las fórmulas y unidades.

Incluye validaciones de valores negativos, dimensiones incompatibles, divisiones entre cero y rangos inválidos.

## 28. Catálogo de construcción

Implementa catálogos de:

- Materiales.
- Mano de obra.
- Herramientas.
- Equipos.
- Maquinaria.
- Conceptos.
- Unidades.
- Categorías.
- Proveedores.
- Tarifas.
- Rendimientos.

Incluye categorías iniciales de:

- Albañilería.
- Cimentaciones.
- Estructuras.
- Pisos.
- Acabados.
- Pintura.
- Instalaciones.
- Demoliciones.
- Herramientas.
- Transporte.
- Mano de obra.
- Maquinaria.

Cada concepto deberá definir:

- Nombre.
- Descripción.
- Unidad.
- Categoría.
- Características configurables.
- Alcance.
- Método de cálculo.
- Estado.
- Versionado cuando corresponda.

Los catálogos deberán ser administrables por cada empresa.

No utilizar precios nacionales ficticios presentados como valores reales.

## 29. Proveedores e historial de precios

Implementa:

- Registro de proveedores.
- Contactos.
- Datos comerciales.
- Materiales suministrados.
- Precios registrados.
- Condiciones comerciales.
- Historial.
- Comparación.
- Favoritos.
- Observaciones.
- Fechas de actualización.

Cada precio deberá incluir:

- Importe.
- Moneda.
- Unidad.
- Proveedor.
- Región cuando corresponda.
- Fecha.
- Vigencia.
- Fuente.
- Observaciones.

Permite comparar precios compatibles.

No mezclar importes de distintas unidades sin una conversión válida.

Muestra advertencias de precios vencidos o desactualizados.

Permite configurar el periodo considerado como desactualizado.

---

# BLOQUE V. MOTOR EXPERTO Y CÁLCULOS

## 30. Motor experto determinista

Este será el principal diferenciador de ObraCost.

Implementa un motor experto de costos en Python basado en reglas estructuradas y versionadas.

No utilizar modelos de lenguaje para inventar precios.

Organiza el dominio de reglas de la siguiente manera:

```text
api/app/domain/rules/
├── engine.py
├── matcher.py
├── evaluator.py
├── resolver.py
├── explanation.py
├── validation.py
├── versioning.py
└── strategies/
    ├── manual.py
    ├── fixed_rate.py
    ├── progressive_rate.py
    └── unit_price_analysis.py
```

No es obligatorio crear cada archivo si una estructura más sencilla resulta suficiente.

El motor deberá analizar:

- Concepto.
- Unidad.
- Cantidad.
- Tipo de material.
- Espesor.
- Características.
- Alcance.
- Materiales incluidos.
- Mano de obra incluida.
- Herramientas.
- Equipo.
- Región.
- Fecha.
- Vigencia.
- Rendimientos.
- Desperdicios.
- Tarifas.
- Rangos de cantidad.

Implementa cuatro estrategias:

1. Precio manual.
2. Tarifa fija.
3. Tarifa progresiva.
4. Análisis de precios unitarios.

## 31. Flujo del motor

```mermaid
flowchart TD
    A[Datos de la partida] --> B[Validar información]
    B --> C[Normalizar unidades]
    C --> D[Buscar reglas compatibles]
    D --> E[Evaluar condiciones]
    E --> F{Coincidencia válida}
    F -->|Sí| G[Seleccionar estrategia]
    F -->|No| H[Permitir precio manual]
    G --> I[Calcular importe]
    I --> J[Generar explicación]
    J --> K[Validar resultado]
    K --> L[Mostrar sugerencia]
    L --> M[Confirmación del usuario]
```

Define una estrategia determinista para resolver coincidencias:

- Compatibilidad de unidad.
- Compatibilidad de alcance.
- Vigencia.
- Región.
- Especificidad.
- Prioridad configurada.
- Versión de regla.

Si existen reglas igualmente válidas y contradictorias, informa de la ambigüedad.

No seleccionar tarifas arbitrariamente.

Cada sugerencia deberá devolver:

- Cantidad.
- Unidad.
- Precio unitario.
- Importe.
- Estrategia.
- Regla.
- Versión.
- Fecha del precio.
- Origen.
- Condiciones coincidentes.
- Desglose.
- Advertencias.
- Datos faltantes.
- Explicación comprensible.

El usuario podrá confirmar o sustituir la sugerencia por un precio manual.

Registra la decisión final y su origen.

## 32. Administración de reglas

Permite:

- Crear reglas.
- Editar borradores.
- Validar condiciones.
- Simular resultados.
- Activar.
- Desactivar.
- Versionar.
- Consultar historial.
- Comparar versiones.
- Detectar superposiciones.
- Detectar ambigüedades.
- Configurar vigencia.
- Configurar prioridad.

No ejecutar expresiones arbitrarias introducidas por usuarios mediante eval o mecanismos equivalentes.

Utiliza operadores y condiciones explícitamente permitidos.

No permitir que las reglas ejecuten código Python, SQL o JavaScript arbitrario.

Las reglas activadas deberán estar versionadas.

Los presupuestos confirmados conservarán referencias y datos suficientes para reproducir el cálculo aplicado.

## 33. Tarifas progresivas

Implementa tramos progresivos acumulativos.

Ejemplo ficticio:

| Tramo | Tarifa |
|---|---:|
| Primeros 20 m² | $580 MXN/m² |
| Siguientes 30 m² | $520 MXN/m² |
| Superficie superior a 50 m² | $480 MXN/m² |

Para 32 m²:

```text
20 × 580 = 11,600
12 × 520 = 6,240

Total = 17,840 MXN
Precio promedio = 557.50 MXN/m²
```

Convierte este caso en una prueba automatizada de regresión obligatoria.

Valida:

- Cantidades negativas.
- Cantidades decimales.
- Límites exactos.
- Rangos superpuestos.
- Rangos discontinuos.
- Tarifas negativas no permitidas.
- Tarifas vencidas.
- Unidades incompatibles.
- Datos faltantes.

Comprueba mediante pruebas generativas que incrementar la cantidad no reduzca el importe total cuando las tarifas progresivas sean no negativas.

## 34. Precisión monetaria

Utiliza:

- Decimal en Python.
- NUMERIC en PostgreSQL.
- Representaciones decimales exactas en contratos.
- Reglas de cuantización explícitas.
- Formatos regionales únicamente para presentación.

No utilizar float para cálculos monetarios definitivos.

No utilizar números formateados con símbolos monetarios como fuente de cálculo.

Documenta:

- Precisión de cantidades.
- Precisión de precios unitarios.
- Precisión de porcentajes.
- Redondeo de partidas.
- Redondeo de subtotales.
- Redondeo de impuestos.
- Distribución de diferencias de redondeo.
- Política de totales.

Define una política inicial de redondeo explícita y comprueba su consistencia.

No asumir que todas las monedas utilizan dos decimales.

## 35. Fórmulas financieras

Define y documenta una política de cálculo versionada.

Ejemplo de orden inicial:

```text
Costo directo =
    materiales
    + mano de obra
    + herramientas
    + maquinaria
    + otros costos directos

Costos indirectos =
    base configurada × porcentaje de indirectos

Base de utilidad =
    costo directo + costos indirectos

Utilidad =
    base de utilidad × porcentaje de incremento

Subtotal =
    base de utilidad + utilidad

Descuento =
    base configurada × porcentaje de descuento

Base gravable =
    subtotal - descuentos aplicables

Impuestos =
    base gravable × tasa aplicable

Total =
    base gravable + impuestos
```

Ejemplo ilustrativo:

| Operación | Importe |
|---|---:|
| Costo directo | $100,000 |
| Indirectos del 10 % | $10,000 |
| Base de utilidad | $110,000 |
| Incremento del 15 % | $16,500 |
| Subtotal | $126,500 |
| Descuento del 5 % | $6,325 |
| Base gravable | $120,175 |
| Impuesto ilustrativo del 16 % | $19,228 |
| Total | $139,403 |

Este ejemplo es una política de cálculo demostrativa, no una regla fiscal universal.

Diferencia margen de utilidad e incremento sobre costo.

```text
Incremento sobre costo:
precio = costo × (1 + incremento)

Margen sobre venta:
precio = costo / (1 - margen)
```

Para un costo de $100:

- Incremento del 20 %: $120.
- Margen del 20 %: $125.

Valida los límites de los porcentajes.

No permitir un margen igual o superior al 100 % en esa fórmula.

Evita aplicar dos veces costos indirectos, utilidad, desperdicios o impuestos.

Diferencia costos calculados y precios comerciales que ya incluyen cargos.

Permite definir impuestos configurables sin asumir que todas las operaciones están sujetas a la misma tasa.

Registra la política aplicada en cada versión confirmada.

## 36. Análisis de precios unitarios — APU

Implementa un módulo profesional de APU.

Cada análisis podrá incluir:

- Materiales.
- Mano de obra.
- Herramientas.
- Maquinaria.
- Equipos.
- Transporte.
- Subcontratos.
- Rendimientos.
- Desperdicios.
- Cantidades por unidad de obra.
- Costos unitarios.
- Costos parciales.

Calcula:

- Costo de materiales.
- Costo de mano de obra.
- Costo de herramientas.
- Costo de maquinaria.
- Otros costos directos.
- Costo directo total.
- Indirectos cuando corresponda.
- Utilidad cuando corresponda.
- Precio unitario final.

Diferencia un APU de una tarifa comercial registrada.

Permite reutilizar análisis como plantillas.

Evita dependencias circulares entre conceptos compuestos.

Conserva una copia de los insumos, precios, cantidades y rendimientos utilizados al confirmar una versión.

## 37. Explosión de insumos

Genera un consolidado de recursos necesarios.

Incluye:

- Insumo.
- Unidad.
- Cantidad requerida.
- Desperdicio.
- Cantidad total.
- Precio unitario.
- Costo.
- Proveedor.
- Conceptos de origen.

Agrupa únicamente recursos compatibles.

No inferir consumos de materiales cuando una partida únicamente contiene una tarifa comercial sin desglose.

Identifica los conceptos que no tienen información suficiente para formar parte de la explosión de insumos.

Diferencia cantidades de cálculo y cantidades comerciales de compra.

Ejemplo:

- Cantidad calculada: 14.3 sacos.
- Cantidad sugerida de compra: 15 sacos.

No alterar los costos del presupuesto sin una decisión explícita sobre la política de compra.

Permite exportar en PDF y Excel.

## 38. Detección de inconsistencias

Implementa validaciones para detectar:

- Unidades incompatibles.
- Cantidades negativas.
- Partidas incompletas.
- Tarifas vencidas.
- Precios faltantes.
- Alcances incompatibles.
- Posibles conceptos duplicados.
- Costos incluidos más de una vez.
- Impuestos duplicados.
- Reglas ambiguas.
- Totales inconsistentes.

Ejemplo:

Si una barda incluye cimentación y existe otra partida de cimentación, muestra una advertencia.

No eliminar automáticamente conceptos.

Permite revisar, justificar y confirmar las advertencias cuando no constituyan errores bloqueantes.

Diferencia:

- Error bloqueante.
- Advertencia.
- Información.

## 39. Escenarios de presupuesto

Permite comparar alternativas:

- Económica.
- Estándar.
- Premium.
- Personalizadas.

Cada escenario podrá modificar:

- Materiales.
- Proveedores.
- Tarifas.
- Cantidades autorizadas.
- Alcance.
- Ajustes comerciales.

El presupuesto original deberá permanecer intacto.

Muestra:

- Diferencia por partida.
- Diferencia de materiales.
- Diferencia de mano de obra.
- Diferencia de costos.
- Diferencia porcentual.
- Diferencia total.

No recomendar cambios que comprometan requisitos estructurales o de seguridad.

## 40. Simulador de costos

Implementa simulaciones para:

- Aumento de materiales.
- Incremento de mano de obra.
- Incremento de maquinaria.
- Variación de proveedores.
- Cambios de rendimiento.
- Cambios de utilidad.
- Cambios de descuentos.

Los resultados deberán identificarse como simulaciones.

No modificar automáticamente presupuestos confirmados.

Permite guardar una simulación como escenario independiente.

## 41. Presupuesto objetivo

Permite definir un presupuesto económico objetivo.

El sistema podrá mostrar:

- Diferencia respecto al presupuesto actual.
- Partidas con mayor impacto.
- Alternativas comerciales registradas.
- Variaciones de proveedores.
- Escenarios posibles.

No eliminar automáticamente partidas esenciales.

No reducir especificaciones estructurales.

No presentar alternativas no verificadas como soluciones técnicamente equivalentes.

El contratista deberá tomar la decisión final.

---

# BLOQUE VI. COTIZACIONES Y DOCUMENTOS

## 42. Sistema de cotizaciones

Implementa el flujo:

```text
Borrador
→ En revisión
→ Confirmada
→ Emitida
→ Enviada
→ Aceptada o rechazada
```

Considera estados de:

- Vencimiento.
- Cancelación.
- Sustitución por una versión posterior.

Define las transiciones válidas mediante una máquina de estados documentada.

Cada cotización deberá incluir:

- Folio.
- Versión.
- Datos comerciales.
- Logotipo.
- Cliente.
- Obra.
- Fecha de emisión.
- Vigencia.
- Conceptos.
- Cantidades.
- Unidades.
- Precios de venta.
- Subtotal.
- Descuentos.
- Impuestos.
- Total.
- Condiciones comerciales.
- Observaciones.

Implementa:

- Vista previa.
- Confirmación.
- Emisión.
- Descarga.
- Compartición.
- Historial.
- Duplicación.
- Comparación de versiones.
- Cancelación.
- Aceptación.
- Rechazo.

## 43. Inmutabilidad y versionado

Una cotización emitida no deberá modificarse directamente.

Utiliza snapshots que incluyan los datos necesarios para reproducir el documento.

Los snapshots deberán conservar:

- Datos comerciales relevantes.
- Datos del cliente.
- Partidas.
- Cantidades.
- Precios.
- Descuentos.
- Impuestos.
- Totales.
- Condiciones.
- Política de cálculo.
- Referencias de reglas.

Actualizar el catálogo no deberá modificar cotizaciones anteriores.

Una corrección deberá generar una nueva versión.

Implementa folios únicos por organización mediante mecanismos seguros ante concurrencia.

No utilizar únicamente MAX(folio) + 1 sin protección transaccional.

## 44. Comparación de versiones

Permite comparar dos versiones de un presupuesto o cotización.

Muestra:

- Partidas agregadas.
- Partidas eliminadas.
- Cantidades modificadas.
- Cambios de precio.
- Cambios de alcance.
- Ajustes.
- Diferencia total.
- Diferencia porcentual.

Utiliza identificadores estables de partidas para reconocer modificaciones cuando corresponda.

No depender únicamente del nombre del concepto.

## 45. Generación profesional de PDF

Utiliza ReportLab o una alternativa técnicamente justificada.

Diseña documentos comerciales con:

- Logotipo.
- Identidad de la empresa.
- Folio.
- Datos del cliente.
- Información de obra.
- Tabla de conceptos.
- Encabezados repetidos por página.
- Totales destacados.
- Vigencia.
- Condiciones.
- Observaciones.
- Numeración.
- Pie de página.
- Tipografía legible.
- Márgenes apropiados.

Controla textos extensos y saltos de página.

Verifica documentos de una página y documentos multipágina.

No exponer:

- Costos internos.
- Utilidad interna.
- Reglas confidenciales.
- Datos privados de proveedores.

El PDF deberá utilizar exactamente los datos de la versión confirmada.

No recalcular importes dentro del generador PDF.

## 46. Recuperación de fallos de PDF

Diferencia el estado comercial de la cotización del estado técnico del archivo.

Estados técnicos:

```text
pending
processing
ready
failed
retrying
```

Flujo:

```mermaid
flowchart TD
    A[Confirmar versión] --> B[Guardar snapshot]
    B --> C[Registrar trabajo]
    C --> D[Generar PDF]
    D --> E[Subir a Storage]
    E --> F{Archivo verificado}
    F -->|Sí| G[Documento disponible]
    F -->|No| H[Registrar fallo]
    H --> I[Reintento controlado]
    I --> D
```

Utiliza transacciones para crear la versión y registrar el trabajo persistente.

Considera que PostgreSQL y Storage no comparten una transacción atómica.

Implementa compensaciones, reintentos e idempotencia.

Evita archivos duplicados.

No mostrar «PDF generado correctamente» hasta que el documento esté disponible y verificado.

En Android, permite compartir el archivo mediante el menú nativo.

## 47. Portal del cliente

Implementa un portal limitado donde un cliente pueda:

- Consultar una cotización autorizada.
- Revisar conceptos.
- Descargar PDF.
- Aceptar.
- Rechazar.
- Registrar observaciones.

Utiliza enlaces con tokens aleatorios de alta entropía.

Los enlaces deberán ser:

- Revocables.
- Limitados.
- Expirables.
- Asociados a una versión específica.

Almacena hashes de tokens cuando corresponda.

Protege contra intentos repetidos y exposición de información adicional.

Registra fecha, versión, resultado y evidencia técnica apropiada.

No presentar una aceptación mediante enlace como firma electrónica certificada.

## 48. Importación y exportación

Implementa archivos Excel para:

- Materiales.
- Conceptos.
- Tarifas.
- Proveedores.
- Presupuestos.
- APU.
- Explosión de insumos.
- Reportes.

Flujo de importación:

```text
Descargar plantilla
→ Seleccionar archivo
→ Validar formato
→ Analizar registros
→ Mostrar vista previa
→ Resolver errores
→ Confirmar
→ Procesar
→ Mostrar resultado
```

Incluye:

- Validación de columnas.
- Tipos de datos.
- Registros inválidos.
- Duplicidades.
- Límites de tamaño.
- Resumen de importación.
- Política explícita de actualización.

No ejecutar macros.

No confiar en fórmulas de archivos importados.

Protege las exportaciones contra inyección de fórmulas de hojas de cálculo.

## 49. Evidencias y gestión documental

Permite adjuntar:

- Fotografías.
- Planos PDF.
- Documentos.
- Evidencias de visitas.
- Archivos comerciales.

Implementa:

- Captura desde cámara.
- Selección desde galería.
- Vista previa.
- Indicador de carga.
- Progreso.
- Cancelación.
- Reintento.
- Descarga.
- Archivado o eliminación autorizada.

Verifica tamaño y contenido.

No renderizar archivos potencialmente peligrosos como HTML ejecutable.

Mantén el almacenamiento privado.

---

# BLOQUE VII. SEGUIMIENTO COMERCIAL Y OPERACIÓN

## 50. Órdenes de cambio

Implementa un módulo para modificaciones solicitadas después de aprobar un presupuesto.

Cada orden deberá incluir:

- Obra.
- Presupuesto o cotización de origen.
- Motivo.
- Alcance.
- Partidas adicionales o modificadas.
- Importe.
- Fecha.
- Estado.
- Aceptación.

No modificar directamente la cotización aprobada original.

Permite generar documentos independientes.

Muestra el impacto acumulado de las órdenes aprobadas.

## 51. Gastos y costos reales

Implementa:

- Compras de materiales.
- Costos reales de mano de obra.
- Gastos de maquinaria.
- Transporte.
- Gastos indirectos.
- Gastos adicionales.
- Comprobantes.

Permite asociar gastos a una obra y, cuando corresponda, a una partida.

Compara:

- Costo presupuestado.
- Costo real.
- Diferencia.
- Desviación porcentual.
- Costo pendiente estimado.

No presentar el sistema como una solución contable o fiscal completa.

## 52. Anticipos y pagos parciales

Permite registrar:

- Anticipos.
- Pagos parciales.
- Fecha.
- Método.
- Referencia.
- Importe.
- Observaciones.
- Comprobante.

Calcula:

- Importe contratado.
- Importe recibido.
- Ajustes.
- Saldo pendiente.

Diferencia claramente:

- Cotizado.
- Aceptado.
- Facturado, cuando exista información válida.
- Cobrado.
- Pendiente.

Registrar un pago no significa procesar una transacción bancaria.

No integrar cobros reales sin autorización y configuración específica.

## 53. Avance de obra y calendario

Implementa un seguimiento básico:

- Actividades.
- Fechas.
- Responsables.
- Estados.
- Hitos.
- Avance.
- Observaciones.
- Evidencias.

Incluye:

- Calendario de obras.
- Agenda de visitas.
- Recordatorios comerciales.
- Cotizaciones próximas a vencer.
- Fechas estimadas.

No desarrollar un sistema avanzado de programación de proyectos sin requisitos específicos.

Diferencia avance físico y avance financiero.

## 54. Dashboard y reportes

Utiliza datos reales de la organización.

Indicadores:

- Obras activas.
- Clientes.
- Presupuestos pendientes.
- Cotizaciones emitidas.
- Cotizaciones aceptadas.
- Cotizaciones rechazadas.
- Importe cotizado.
- Importe contratado.
- Importe cobrado.
- Costos estimados.
- Costos reales registrados.
- Utilidad estimada.
- Saldos pendientes.
- Actividad reciente.

Incluye filtros por fechas, estados y proyectos.

Genera gráficas de:

- Evolución de cotizaciones.
- Tasa de aceptación.
- Variación de materiales.
- Distribución de costos.
- Presupuesto contra costo real.
- Actividad comercial.

Define las fórmulas de cada indicador.

No utilizar datos inventados en producción.

No presentar indicadores con significado ambiguo.

## 55. Búsqueda global

Implementa búsqueda sobre:

- Clientes.
- Obras.
- Presupuestos.
- Cotizaciones.
- Materiales.
- Conceptos.
- Proveedores.

Respeta permisos y organización activa.

Incluye navegación rápida mediante Ctrl + K en web.

Implementa filtros, límites y paginación.

Evita exponer resultados de otras organizaciones.

## 56. Notificaciones

Implementa un centro de notificaciones.

Eventos:

- Cotización aceptada.
- Cotización rechazada.
- Cotización próxima a vencer.
- Invitación.
- Tarifa desactualizada.
- Documento disponible.
- Error de procesamiento.
- Cambios importantes.
- Conflictos de sincronización.

Permite:

- Marcar como leído.
- Consultar historial.
- Configurar preferencias.
- Navegar al recurso relacionado.

Las notificaciones por correo y push deberán requerir configuración válida.

No enviar mensajes reales durante pruebas sin autorización.

## 57. Papelera y recuperación

Implementa archivado y recuperación donde resulte apropiado.

Permite:

- Consultar registros archivados.
- Restaurar.
- Eliminar definitivamente cuando esté permitido.
- Consultar advertencias de dependencias.

No permitir eliminación que rompa documentos históricos, auditoría o integridad referencial.

Define políticas de retención configurables.

---

# BLOQUE VIII. APLICACIÓN OFFLINE Y ADMINISTRACIÓN SAAS

## 58. Funcionamiento offline

Implementa progresivamente persistencia local en Android.

Permite:

- Consultar obras sincronizadas.
- Consultar catálogos autorizados.
- Crear borradores.
- Capturar medidas.
- Agregar partidas.
- Registrar notas.
- Conservar operaciones pendientes.

Utiliza SQLite.

Protege datos sensibles mediante SQLCipher u otro mecanismo compatible y verificado.

Si la configuración de cifrado requiere un development build nativo, documenta y utiliza ese mecanismo en lugar de afirmar que funciona mediante Expo Go.

La clave de cifrado deberá gestionarse mediante almacenamiento seguro apropiado.

No utilizar cifrado con claves hardcodeadas.

## 59. Sincronización

Implementa:

- Cola persistente.
- Identificadores locales.
- Idempotencia.
- Versionado.
- Sincronización incremental.
- Reintentos.
- Detección de conflictos.
- Estado visible.
- Última sincronización.
- Aislamiento por usuario.
- Aislamiento por organización.

Diferencia:

- Sincronizado.
- Pendiente.
- Sin conexión.
- Conflicto.
- Error.

No sincronizar datos de una cuenta hacia otra.

Protege la información local cuando cambie la organización activa.

Al cerrar sesión, aplica una política segura de limpieza y protección de borradores pendientes.

Define límites de funcionamiento offline frente a revocación de permisos.

Los cálculos offline serán preliminares.

La confirmación definitiva y emisión de cotizaciones requerirán validación del servidor.

## 60. Planes y suscripciones

Prepara planes configurables:

- Gratuito.
- Profesional.
- Empresarial.

Permite administrar límites de:

- Colaboradores.
- Proyectos.
- Cotizaciones.
- Almacenamiento.
- Exportaciones.
- APU.
- Funcionalidades avanzadas.

Los límites deberán verificarse en el servidor.

No establecer precios comerciales arbitrariamente.

No bloquear la recuperación de datos por exceder una cuota.

Prepara un adaptador de facturación para una futura integración.

No realizar cobros reales.

Si posteriormente se integra un proveedor de pagos, exigir validación de webhooks, idempotencia, conciliación y manejo seguro de estados.

## 61. Panel de administración SaaS

Implementa un panel separado mediante rutas protegidas.

Ejemplo:

```text
/admin
/admin/organizations
/admin/users
/admin/plans
/admin/subscriptions
/admin/usage
/admin/jobs
/admin/system
/admin/audit
/admin/support
/admin/feature-flags
```

Incluye:

- Organizaciones registradas.
- Usuarios.
- Planes.
- Suscripciones.
- Cuotas.
- Consumo de almacenamiento.
- Trabajos pendientes.
- Errores operativos.
- Salud del sistema.
- Feature flags.
- Comunicados.
- Solicitudes de soporte.
- Auditoría administrativa.

Utiliza principio de mínimo privilegio.

No mostrar documentos privados de contratistas por defecto.

Protege las operaciones administrativas sensibles.

## 62. Feature flags

Permite activar o desactivar funcionalidades de manera controlada.

Utiliza feature flags para:

- Módulos experimentales.
- Funciones avanzadas.
- Despliegues progresivos.
- Funcionalidades por plan.

No utilizar feature flags como sustituto de autorización.

La interfaz y la API deberán aplicar restricciones coherentes.

---

# BLOQUE IX. IDENTIDAD VISUAL Y DISEÑO UX/UI

## 63. Dirección visual

ObraCost deberá transmitir:

- Profesionalismo.
- Precisión.
- Confianza.
- Productividad.
- Construcción.
- Tecnología.

Utiliza como base:

- Azul petróleo.
- Naranja construcción.
- Superficies claras.
- Jerarquía tipográfica.
- Tablas profesionales.
- Iconografía consistente.

Evita interfaces visualmente genéricas.

El producto deberá parecer una herramienta comercial especializada, no una plantilla de dashboard generada automáticamente.

## 64. Paleta de colores

Utiliza inicialmente los siguientes tokens.

### Identidad

| Token | HEX |
|---|---|
| primary-950 | #102B3A |
| primary-800 | #174457 |
| primary-600 | #23647A |
| primary-100 | #DDEDF3 |
| accent-700 | #C2410C |
| accent-600 | #EA580C |
| accent-50 | #FFF1E7 |

### Superficies

| Token | HEX |
|---|---|
| background | #F5F7FA |
| surface | #FFFFFF |
| surface-muted | #F1F5F9 |
| border | #E2E8F0 |
| border-strong | #CBD5E1 |

### Texto

| Token | HEX |
|---|---|
| text-primary | #17232D |
| text-secondary | #64748B |
| text-inverse | #FFFFFF |

### Estados

| Token | HEX |
|---|---|
| success | #15803D |
| warning | #B45309 |
| danger | #B91C1C |
| information | #1D4ED8 |

Verifica contrastes.

Ajusta combinaciones que no cumplan WCAG 2.2 AA.

No utilizar naranja claro con texto blanco cuando el contraste sea insuficiente.

No utilizar únicamente el color para comunicar estados.

## 65. Tipografía y escalas visuales

Tipografía web:

- Inter.
- Alternativas del sistema.
- Números tabulares para importes.

Tipografía móvil:

- Inter o tipografía nativa compatible con la identidad visual.

Escala de espaciado:

```text
4, 8, 12, 16, 20, 24, 32, 40, 48, 64
```

Bordes:

```text
4, 6, 8, 12
```

Utiliza radios mayores únicamente cuando exista una razón visual o funcional.

Animaciones:

- Discretas.
- Breves.
- Interrumpibles.
- Compatibles con reducción de movimiento.

No utilizar animaciones que retrasen operaciones frecuentes.

## 66. Design tokens

Mantén una fuente canónica de tokens dentro de:

```text
web/src/styles/tokens/
```

Genera o sincroniza las equivalencias hacia móvil mediante un script reproducible.

Define tokens de:

- Color.
- Tipografía.
- Espaciado.
- Bordes.
- Elevación.
- Opacidad.
- Z-index.
- Movimiento.
- Estados.
- Tamaños de componentes.

No duplicar manualmente valores sin control de consistencia.

Documenta los tokens.

Implementa modo claro y una variante oscura completa cuando se cumplan los criterios de calidad.

No implementar un modo oscuro superficial que afecte contraste o legibilidad.

## 67. Sistema de componentes

Implementa componentes reutilizables de:

- Button.
- IconButton.
- Input.
- PasswordInput.
- MoneyInput.
- QuantityInput.
- Select.
- Combobox.
- Checkbox.
- Switch.
- RadioGroup.
- DatePicker.
- DataTable.
- Pagination.
- Badge.
- Tooltip.
- Dialog.
- ConfirmDialog.
- Drawer.
- BottomSheet.
- Toast.
- Alert.
- Skeleton.
- EmptyState.
- ErrorState.
- LoadingState.
- SearchField.
- FileUploader.
- StatCard.
- Breadcrumb.
- Tabs.
- Sidebar.
- Topbar.
- BottomNavigation.
- SyncIndicator.
- PriceBreakdown.
- EstimateSummary.
- QuotationPreview.

Incluye variantes de:

- Tamaño.
- Estado.
- Prioridad.
- Deshabilitado.
- Carga.
- Error.
- Foco.
- Selección.

Utiliza Storybook para documentar componentes web relevantes.

No instalar Storybook si existe una incompatibilidad importante sin evaluar una alternativa.

## 68. Calidad visual obligatoria

Evita:

- Degradados exagerados.
- Glassmorphism innecesario.
- Sombras excesivas.
- Tarjetas para todos los elementos.
- Emojis como iconografía funcional.
- Textos promocionales dentro del área de trabajo.
- Espacios desperdiciados.
- Bordes exageradamente redondeados.
- Colores aleatorios.
- Menús duplicados.
- Botones sin función.
- Gráficas decorativas.
- Datos falsos presentados como reales.
- Interfaces que se salen de los límites de pantalla.

Cada elemento deberá tener una finalidad.

Prioriza densidad de información, legibilidad, consistencia y rapidez de operación.

## 69. Layout web

Diseña una estructura principal con:

- Sidebar colapsable.
- Barra superior.
- Selector de organización.
- Búsqueda global.
- Centro de notificaciones.
- Menú de usuario.
- Breadcrumbs cuando aporten valor.
- Área de trabajo.

Agrupa la navegación:

```text
GENERAL
    Inicio

GESTIÓN
    Clientes
    Obras
    Presupuestos
    Cotizaciones

COSTOS
    Catálogo
    Materiales
    Mano de obra
    Equipos
    Proveedores
    Tarifas
    Análisis APU

OPERACIÓN
    Gastos
    Pagos
    Calendario
    Reportes

ADMINISTRACIÓN
    Colaboradores
    Configuración
    Suscripción
    Auditoría
```

Adapta los módulos visibles según permisos.

Evita una barra lateral saturada con todos los recursos expandidos simultáneamente.

## 70. Interfaces web

Implementa progresivamente:

1. Landing page.
2. Inicio de sesión.
3. Registro.
4. Verificación de correo.
5. Recuperación de contraseña.
6. Onboarding.
7. Dashboard.
8. Selector de organización.
9. Gestión de clientes.
10. Detalle de cliente.
11. Gestión de obras.
12. Detalle de obra.
13. Nueva obra.
14. Lista de presupuestos.
15. Editor de presupuesto.
16. Detalle de presupuesto.
17. Calculadora de cantidades.
18. Biblioteca de conceptos.
19. Catálogo.
20. Materiales.
21. Mano de obra.
22. Maquinaria.
23. Proveedores.
24. Historial de precios.
25. Reglas y tarifas.
26. Simulador de reglas.
27. Editor APU.
28. Explosión de insumos.
29. Escenarios.
30. Comparador de versiones.
31. Cotizaciones.
32. Visor PDF.
33. Historial de documentos.
34. Portal del cliente.
35. Órdenes de cambio.
36. Gastos.
37. Pagos.
38. Calendario.
39. Reportes.
40. Evidencias.
41. Colaboradores.
42. Notificaciones.
43. Configuración comercial.
44. Perfil.
45. Preferencias.
46. Suscripciones.
47. Auditoría.
48. Papelera.
49. Centro de ayuda.
50. Administración SaaS.
51. Acceso denegado.
52. Error del sistema.
53. Página no encontrada.

## 71. Diseño específico de pantallas centrales

### Dashboard

Utiliza:

- Encabezado compacto.
- Indicadores operativos.
- Acciones rápidas.
- Obras recientes.
- Presupuestos pendientes.
- Actividad reciente.
- Alertas relevantes.

No saturar con gráficas.

### Editor de presupuesto

Prioriza:

- Identificación de la obra.
- Estado del presupuesto.
- Indicador de guardado.
- Tabla principal.
- Barra de herramientas.
- Buscador de conceptos.
- Panel lateral de partida.
- Resumen financiero.
- Acciones de guardar y confirmar.

Mantén visibles los importes importantes durante el desplazamiento cuando resulte apropiado.

### Catálogo

Utiliza:

- Navegación por categorías.
- Filtros.
- Búsqueda.
- Tabla.
- Estado de vigencia.
- Precio.
- Unidad.
- Proveedor.
- Acciones contextuales.

### Motor experto

Muestra:

- Datos de la partida.
- Tarifa sugerida.
- Regla aplicada.
- Desglose.
- Fecha.
- Advertencias.
- Alternativas compatibles.
- Acción de utilizar sugerencia.
- Acción de ingresar precio manual.

No utilizar ilustraciones de robots ni mensajes que simulen conversación con una IA.

### Cotizaciones

Prioriza:

- Folio.
- Cliente.
- Obra.
- Fecha.
- Vigencia.
- Estado.
- Importe.
- Historial.
- Vista previa.
- Descarga.

### Configuración

Agrupa opciones mediante secciones comprensibles.

Evita formularios enormes sin jerarquía.

## 72. Interfaces móviles

Implementa:

1. Arranque.
2. Bienvenida.
3. Login.
4. Registro.
5. Recuperación de contraseña.
6. Onboarding.
7. Inicio.
8. Obras.
9. Detalle de obra.
10. Nueva obra.
11. Clientes.
12. Nuevo cliente.
13. Presupuestos.
14. Nuevo presupuesto.
15. Detalle de presupuesto.
16. Agregar partida.
17. Captura de medidas.
18. Calculadora.
19. Sugerencia de costo.
20. Desglose de cálculo.
21. Catálogo.
22. Detalle de concepto.
23. Cotizaciones.
24. Visor PDF.
25. Confirmación de PDF generado.
26. Captura de evidencia.
27. Galería de documentos.
28. Gastos.
29. Notificaciones.
30. Sincronización.
31. Perfil.
32. Ajustes.
33. Gestión de sesión.

Navegación inferior:

```text
Inicio | Obras | Presupuestos | Catálogo | Perfil
```

Adapta Material Design 3 al sistema visual propio.

Respeta:

- Áreas seguras.
- Gestos.
- Teclado.
- Botón Atrás.
- Escalado de texto.
- Objetivos táctiles.
- Orientación admitida.
- Diferentes dimensiones de pantalla.

No permitir desbordamientos.

## 73. Contratos visuales

Documenta las pantallas relevantes antes o durante su implementación.

Ejemplo:

```text
web/docs/interfaces/
├── AUTH.md
├── DASHBOARD.md
├── CLIENTS.md
├── PROJECTS.md
├── ESTIMATE_EDITOR.md
├── CATALOG.md
├── PRICING_ENGINE.md
├── QUOTATIONS.md
├── REPORTS.md
└── SETTINGS.md
```

Cada contrato deberá incluir:

- Objetivo.
- Ruta.
- Roles.
- Permisos.
- Componentes.
- Campos.
- Validaciones.
- Endpoints.
- Navegación.
- Estados de carga.
- Estados vacíos.
- Estados de error.
- Comportamiento adaptable.
- Acciones principales.
- Criterios de aceptación.

Realiza lo equivalente para móvil.

## 74. Mensajes del sistema

Utiliza español natural y profesional.

Ejemplos:

- Presupuesto guardado.
- Cambios pendientes de sincronizar.
- No encontramos una tarifa compatible.
- Registra un precio manual para continuar.
- Esta tarifa necesita actualizarse.
- Revisa las cantidades de la partida.
- La cotización está en proceso de generación.
- Cotización emitida correctamente.
- PDF disponible para descargar.
- No tienes permisos para realizar esta acción.
- Este presupuesto se modificó desde otro dispositivo.

No exponer trazas técnicas.

No utilizar mensajes de éxito antes de confirmar la operación.

No utilizar alert() o confirm() del navegador como interfaz definitiva.

Utiliza diálogos personalizados accesibles.

## 75. Branding

Crea recursos gráficos originales:

- Logotipo.
- Isotipo.
- Variante horizontal.
- Variante monocromática.
- Variante para fondos oscuros.
- Favicon.
- Icono Android.
- Icono adaptativo.
- Banner de GitHub.
- Recursos documentales.

Relaciona la identidad con construcción, cantidades, precisión y tecnología.

No copiar marcas existentes.

Organiza archivos fuente vectoriales.

Utiliza SVG cuando resulte apropiado.

Documenta variantes y usos permitidos.

---

# BLOQUE X. API, CONTRATOS Y ESTÁNDARES

## 76. Diseño REST

Versiona la API mediante:

```text
/api/v1/
```

Grupos de endpoints:

```text
/api/v1/me
/api/v1/organizations
/api/v1/memberships
/api/v1/clients
/api/v1/projects
/api/v1/estimates
/api/v1/estimate-items
/api/v1/measurements
/api/v1/catalog
/api/v1/materials
/api/v1/labor
/api/v1/equipment
/api/v1/suppliers
/api/v1/pricing-rules
/api/v1/pricing/suggestions
/api/v1/unit-price-analyses
/api/v1/resource-breakdowns
/api/v1/scenarios
/api/v1/quotations
/api/v1/change-orders
/api/v1/expenses
/api/v1/payments
/api/v1/scheduling
/api/v1/attachments
/api/v1/imports
/api/v1/exports
/api/v1/reports
/api/v1/notifications
/api/v1/subscriptions
/api/v1/audit
/api/v1/sync
/api/v1/admin
```

Endpoints operativos:

```text
/health
/health/ready
/docs
/redoc
/openapi.json
```

Los endpoints son una referencia de recursos, no una obligación de adoptar rutas incorrectas cuando exista una organización REST más coherente.

Documenta las rutas definitivas.

## 77. Contratos de API

Implementa:

- Esquemas Pydantic.
- OpenAPI.
- Tipos generados.
- Validación de parámetros.
- Paginación.
- Ordenamiento.
- Filtros.
- Búsqueda.
- Límites máximos.
- Respuestas consistentes.

Utiliza códigos HTTP semánticos.

Implementa errores basados en RFC 9457 o una alternativa documentada.

Ejemplo:

```json
{
  "type": "about:blank",
  "title": "Conflicto de versión",
  "status": 409,
  "detail": "El presupuesto fue modificado desde otro dispositivo.",
  "code": "ESTIMATE_VERSION_CONFLICT",
  "request_id": "identificador"
}
```

No devolver trazas internas.

Utiliza identificadores de solicitud.

Define contratos precisos para importes decimales, fechas, identificadores y estados.

## 78. Idempotencia

Implementa idempotencia en operaciones sensibles:

- Emisión de cotizaciones.
- Generación de documentos.
- Importaciones.
- Registro de pagos.
- Sincronización.
- Creación de trabajos.
- Operaciones que puedan repetirse por reintentos.

Asocia las claves con:

- Usuario.
- Organización.
- Operación.
- Contenido relevante.
- Resultado.
- Vigencia.

No permitir que una clave utilizada para una operación distinta recupere un resultado incorrecto.

## 79. Estándares Python

Cumple:

- PEP 8.
- PEP 257.
- PEP 484.
- Type hints.
- Ruff lint.
- Ruff format.
- mypy.
- Docstrings relevantes.

Convenciones:

```text
snake_case: funciones, variables, módulos
PascalCase: clases
UPPER_CASE: constantes
```

Utiliza una longitud de línea consistente de 88 caracteres como excepción de estilo documentada respecto de la recomendación tradicional de PEP 8.

No mezclar formateadores contradictorios.

Evita:

- Funciones excesivamente largas.
- Código muerto.
- Excepciones capturadas indiscriminadamente.
- Imports innecesarios.
- Lógica monetaria duplicada.
- Mutaciones inesperadas.
- Estado global sensible.

## 80. Estándares TypeScript

Cumple:

- TypeScript Strict.
- ESLint.
- Prettier.
- Reglas oficiales de React Hooks.

Utiliza:

- PascalCase para componentes y tipos.
- camelCase para funciones y variables.
- Tipos de dominio claros.
- Validaciones de datos externos.
- Componentes pequeños y reutilizables.

Evita any injustificado.

No utilizar ts-ignore para ocultar errores.

No duplicar tipos que pueden generarse desde OpenAPI.

No mantener estados derivados innecesarios.

## 81. Estándares SQL

Utiliza:

- snake_case.
- Migraciones versionadas.
- Restricciones.
- Claves foráneas.
- Índices justificados.
- Transacciones.
- Consultas parametrizadas.
- Políticas RLS.
- SQLFluff cuando resulte compatible.

Documenta consultas complejas.

Utiliza EXPLAIN cuando sea necesario diagnosticar rendimiento.

No crear índices arbitrariamente.

Evita consultas N+1.

## 82. Principios generales

Aplica de forma razonable:

- SOLID.
- DRY.
- KISS.
- YAGNI.
- Separación de responsabilidades.
- Alta cohesión.
- Bajo acoplamiento.
- Composición.
- Dependencias explícitas.

No utilizar patrones por apariencia.

No crear abstracciones sin consumidores reales.

No fragmentar innecesariamente archivos simples.

No introducir complejidad únicamente para demostrar conocimientos técnicos.

---

# BLOQUE XI. CALIDAD, PRUEBAS Y OBSERVABILIDAD

## 83. Estrategia de pruebas

Implementa pruebas automatizadas desde las primeras fases.

### API

Utiliza:

- Pytest.
- HTTPX.
- Hypothesis.
- Pruebas unitarias.
- Pruebas de integración.
- Pruebas de regresión.
- Pruebas de contratos.

### PostgreSQL

Utiliza pgTAP o herramientas equivalentes.

Verifica:

- Integridad referencial.
- Restricciones.
- Políticas RLS.
- Aislamiento.
- Permisos.
- Funciones SQL.

### Web

Utiliza:

- Vitest.
- React Testing Library.
- Playwright.
- axe-core.
- Regresión visual.

### Móvil

Utiliza:

- React Native Testing Library.
- Maestro.
- Emulador Android.
- Dispositivo físico cuando esté disponible.

### Contratos

Evalúa Schemathesis o una herramienta equivalente compatible.

### Rendimiento

Utiliza k6 o Locust cuando existan escenarios justificados.

No instalar todas las herramientas si existe redundancia.

Selecciona herramientas mantenibles y compatibles.

## 84. Casos críticos obligatorios

Implementa y ejecuta pruebas para comprobar:

1. Una organización no puede consultar datos de otra.
2. Una organización no puede modificar datos de otra.
3. Un usuario no puede escalar sus privilegios.
4. Un usuario sin permisos no puede modificar tarifas.
5. La Data API no permite omitir reglas críticas.
6. Las relaciones cruzadas entre empresas son rechazadas.
7. Una tarifa vencida genera una advertencia.
8. Una partida sin tarifa permite precio manual.
9. El ejemplo de 32 m² genera exactamente $17,840 MXN.
10. El promedio del ejemplo es $557.50 MXN/m².
11. Los tramos progresivos no reducen el total al aumentar cantidad.
12. Las unidades incompatibles son rechazadas.
13. Una regla ambigua no se selecciona arbitrariamente.
14. Un margen inválido es rechazado.
15. No se duplican cargos.
16. Actualizar tarifas no modifica cotizaciones anteriores.
17. El PDF coincide con el snapshot confirmado.
18. Un PDF extenso conserva su estructura.
19. Un fallo de Storage permite recuperar el trabajo.
20. Un reintento no genera documentos duplicados.
21. Web y móvil reciben el mismo cálculo definitivo.
22. Una edición concurrente no sobrescribe cambios silenciosamente.
23. Una URL firmada vencida deja de permitir acceso.
24. Una importación inválida no corrompe información.
25. Una exportación no introduce fórmulas peligrosas.
26. Una operación offline repetida no duplica datos.
27. Un conflicto offline puede resolverse.
28. El cierre de sesión protege la información local.
29. Un enlace de cotización no permite consultar otras versiones.
30. Los módulos respetan límites y permisos comerciales.

No alterar pruebas válidas únicamente para obtener resultados satisfactorios.

No inventar porcentajes de cobertura.

## 85. Accesibilidad

Utiliza WCAG 2.2 AA como objetivo.

Incluye:

- Navegación mediante teclado.
- Foco visible.
- Etiquetas.
- Lectores de pantalla.
- Contraste.
- Estados comprensibles.
- Mensajes de error asociados a campos.
- Reducción de movimiento.
- Objetivos táctiles.
- Escalado de texto.

Verifica la navegación por teclado en web.

Verifica lectores de pantalla y comportamientos relevantes en Android cuando sea posible.

No afirmar conformidad completa sin realizar una evaluación suficiente.

## 86. Rendimiento

Optimiza:

- Consultas.
- Paginación.
- Caché.
- Tablas.
- Listas móviles.
- Imágenes.
- Archivos.
- Carga inicial.
- Dependencias.
- Generación de documentos.

Define presupuestos de rendimiento medibles según el entorno.

Registra:

- Hardware.
- Versión.
- Configuración.
- Volumen de datos.
- Método de medición.

No inventar métricas.

No aplicar optimizaciones prematuras que compliquen innecesariamente el sistema.

## 87. Observabilidad

Implementa:

- Logging estructurado.
- Request ID.
- Correlation ID para trabajos.
- Manejo de errores.
- Health checks.
- Readiness checks.
- Métricas operativas.
- Latencia.
- Tasa de errores.
- Estado de trabajos.
- Reintentos.
- Diagnósticos.

Evalúa OpenTelemetry cuando aporte valor.

Prepara integraciones opcionales de monitoreo.

No activar servicios de pago sin autorización.

No registrar datos personales innecesarios, contraseñas, JWT ni documentos completos.

## 88. Auditoría

Registra operaciones relevantes:

- Cambios de permisos.
- Invitaciones.
- Creación de organizaciones.
- Cambios comerciales.
- Actualización de tarifas.
- Confirmación de presupuestos.
- Emisión de cotizaciones.
- Aceptación.
- Rechazo.
- Archivado.
- Restauración.
- Operaciones administrativas.

Incluye:

- Actor.
- Organización.
- Acción.
- Recurso.
- Identificador.
- Fecha.
- Request ID.
- Cambios permitidos.

Protege los registros frente a modificación no autorizada.

Define retención y acceso a los registros.

## 89. Respaldos y recuperación

Documenta:

- Estrategia de respaldo.
- Capacidades disponibles según el plan de Supabase.
- Exportación de datos.
- Respaldo de archivos.
- Restauración.
- Recuperación de migraciones fallidas.
- Objetivos de recuperación.
- Procedimientos de incidentes.

No asumir que una copia de PostgreSQL incluye automáticamente los objetos de Storage.

Verifica ambos componentes.

Realiza pruebas de restauración en entornos no productivos cuando sea posible.

---

# BLOQUE XII. DESARROLLO, DOCKER Y AUTOMATIZACIÓN

## 90. Experiencia de desarrollo

El proyecto deberá ser reproducible en:

- Windows.
- Linux.
- macOS cuando sea compatible.

Prioriza Windows y Visual Studio Code.

Implementa scripts como:

```text
api/scripts/
├── setup.ps1
├── dev.ps1
├── test.ps1
├── doctor.ps1
├── setup.sh
├── dev.sh
├── test.sh
└── doctor.sh
```

Evita scripts que requieran privilegios administrativos innecesarios.

El diagnóstico deberá verificar:

- Python.
- Node.js.
- Gestor de paquetes.
- Git.
- Docker.
- Supabase CLI.
- Android SDK cuando corresponda.
- Variables de entorno.
- Puertos.
- Conectividad.
- Dependencias.

No imprimir secretos.

## 91. Visual Studio Code

Configura:

```text
.vscode/
├── settings.json
├── extensions.json
├── tasks.json
└── launch.json
```

Incluye tareas:

```text
ObraCost: Setup
ObraCost: Doctor
ObraCost: Web
ObraCost: API
ObraCost: Mobile
ObraCost: Supabase
ObraCost: Worker
ObraCost: Test All
ObraCost: Build
ObraCost: Docs
```

Utiliza rutas relativas.

No incluir configuraciones personales de la máquina del desarrollador.

No modificar preferencias globales del usuario.

## 92. Docker

Implementa Dockerfiles para:

- Web.
- API.
- Worker mediante imagen compartida cuando resulte conveniente.

Utiliza:

- Builds reproducibles.
- Builds multietapa cuando corresponda.
- Usuarios no privilegiados.
- Health checks.
- Redes internas.
- Configuración mediante entorno.
- Logs.
- Reinicios controlados.

Docker Compose deberá ejecutar los servicios necesarios.

Supabase local podrá gestionarse mediante Supabase CLI.

No crear otra base PostgreSQL de aplicación paralela a Supabase sin una necesidad explícita.

No intentar ejecutar la aplicación Android como si fuera un contenedor web.

Documenta la conexión del emulador y dispositivo físico con la API local.

## 93. Variables de entorno

### Web

```text
VITE_API_URL=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_APP_ENV=
```

### Móvil

```text
EXPO_PUBLIC_API_URL=
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
EXPO_PUBLIC_APP_ENV=
```

### API

```text
APP_NAME=ObraCost
APP_ENV=development
API_V1_PREFIX=/api/v1

SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
SUPABASE_JWT_ISSUER=

DATABASE_URL=
SUPABASE_STORAGE_BUCKET=
CORS_ORIGINS=
LOG_LEVEL=
```

Adapta los nombres a la configuración vigente de Supabase.

No exigir secretos administrativos si no se necesitan.

Diferencia variables:

- Públicas.
- Privadas.
- Obligatorias.
- Opcionales.
- Exclusivas de desarrollo.
- Exclusivas de producción.

Las variables VITE_ y EXPO_PUBLIC_ nunca deberán contener secretos.

## 94. CI/CD

Configura GitHub Actions para ejecutar:

- Instalación reproducible.
- Ruff check.
- Ruff format check.
- mypy.
- Pytest.
- ESLint.
- Prettier check.
- TypeScript check.
- Vitest.
- Build web.
- Validaciones Expo.
- Pruebas de integración.
- Pruebas RLS.
- Validación OpenAPI.
- Construcción de documentación.
- Escaneo de secretos.
- Escaneo de dependencias.
- Construcción Docker.

Evalúa:

- Gitleaks.
- pip-audit.
- npm audit.
- Trivy.
- SBOM cuando aporte valor.

Fija versiones confiables de acciones y dependencias críticas.

Utiliza permisos mínimos en workflows.

No exponer secretos a ejecuciones no confiables.

No desplegar automáticamente producción sin controles.

## 95. Despliegue

Prepara entornos separados.

Para VPS utiliza Caddy como proxy inverso, salvo incompatibilidad justificada.

Incluye:

- HTTPS.
- Dominios configurables.
- Reverse proxy.
- Redes privadas.
- Variables de entorno.
- Health checks.
- Logs.
- Límites de solicitudes.
- Estrategia de actualización.
- Recuperación.

No inventar dominios, direcciones IP, puertos asignados ni credenciales.

No ejecutar despliegues externos sin autorización.

No modificar carpetas, servicios o contenedores ajenos a ObraCost.

## 96. Construcción Android

Documenta:

- Expo.
- Android Studio.
- Android SDK.
- Emulador.
- Dispositivo físico.
- Development build.
- APK.
- AAB.
- EAS Build cuando corresponda.
- Firma de aplicaciones.
- Gestión segura de credenciales.

No incluir archivos de firma privados en Git.

No afirmar que existe una APK funcional sin haberla generado y comprobado.

Si no existe un entorno Android disponible, documenta los comandos exactos y las pruebas pendientes.

---

# BLOQUE XIII. DOCUMENTACIÓN INTERNA Y EXTERNA

## 97. README principal

Utiliza como referencia de presentación el README de FaceVector AI proporcionado por el usuario.

Crea una presentación propia de ObraCost.

Incluye:

- Banner SVG centrado.
- Logotipo.
- Nombre.
- Descripción breve.
- Badges tecnológicos.
- Estado real del proyecto.
- Características.
- Capturas reales.
- Arquitectura.
- Diagrama de comunicación.
- Tabla de tecnologías.
- Estructura de carpetas.
- Requisitos.
- Inicio rápido.
- Instalación.
- Configuración Supabase.
- Comandos.
- Pruebas.
- Calidad de código.
- Despliegue.
- Seguridad.
- Limitaciones.
- Roadmap.
- Documentación.
- Créditos.
- Licencias.

Ejemplo de encabezado:

```html
<p align="center">
  <img
    src="api/docs/assets/branding/banner.svg"
    alt="ObraCost"
    width="1120"
  >
</p>
```

Utiliza badges coherentes con la identidad gráfica.

No utilizar badges de compilación exitosa, cobertura o seguridad si no existe evidencia verificable.

No incluir enlaces a demos inexistentes.

## 98. README por aplicación

Cada carpeta principal deberá contar con su propio README.

### web/README.md

Incluye:

- Descripción.
- Stack.
- Requisitos.
- Instalación.
- Comandos.
- Arquitectura.
- Variables de entorno.
- Integración API.
- Sistema de diseño.
- Pruebas.
- Build.
- Despliegue.

### movil/README.md

Incluye:

- Descripción.
- Stack.
- Requisitos.
- Expo.
- Android.
- Variables de entorno.
- Navegación.
- Permisos.
- Sincronización.
- Pruebas.
- APK.
- AAB.

### api/README.md

Incluye:

- Descripción.
- Stack.
- Instalación.
- Configuración.
- Supabase.
- Migraciones.
- Arquitectura.
- Motor experto.
- Endpoints.
- Workers.
- Pruebas.
- Seguridad.
- Despliegue.

Evita repetir documentación extensa entre README.

Utiliza enlaces relativos hacia fuentes canónicas.

## 99. Documentación general

Organiza:

```text
api/docs/
├── README.md
├── ESPECIFICACION_MAESTRA.md
├── architecture/
├── database/
├── requirements/
├── decisions/
├── research/
├── security/
├── endpoints/
├── business/
├── deployment/
├── runbooks/
├── manuals/
└── assets/
    ├── branding/
    ├── diagrams/
    └── screenshots/
```

Incluye documentos sobre:

- Arquitectura.
- Flujo del sistema.
- Base de datos.
- Modelo entidad-relación.
- Diccionario de datos.
- Supabase.
- Sistema experto.
- Reglas de negocio.
- Cálculos.
- APU.
- Explosión de insumos.
- Redondeo monetario.
- Autenticación.
- Autorización.
- Seguridad.
- API.
- Versionado.
- Almacenamiento.
- Generación PDF.
- Excel.
- Sincronización.
- Instalación.
- Despliegue.
- Variables de entorno.
- Pruebas.
- Rendimiento.
- Respaldos.
- Solución de errores.
- Manual del desarrollador.

## 100. Documentación web

```text
web/docs/
├── README.md
├── ARQUITECTURA.md
├── INSTALACION.md
├── COMPONENTES.md
├── DESIGN_SYSTEM.md
├── DESIGN_TOKENS.md
├── NAVEGACION.md
├── MAPA_DE_INTERFACES.md
├── FORMULARIOS.md
├── GESTION_DE_ESTADO.md
├── INTEGRACION_API.md
├── AUTENTICACION.md
├── ACCESIBILIDAD.md
├── PRUEBAS.md
├── DESPLIEGUE.md
├── SOLUCION_DE_ERRORES.md
├── MANUAL_USUARIO.md
└── interfaces/
```

Documenta relaciones entre rutas, páginas, componentes, servicios y endpoints.

## 101. Documentación móvil

```text
movil/docs/
├── README.md
├── ARQUITECTURA.md
├── INSTALACION.md
├── CONFIGURACION_ANDROID.md
├── NAVEGACION.md
├── MAPA_DE_INTERFACES.md
├── DESIGN_SYSTEM.md
├── COMPONENTES.md
├── PERMISOS.md
├── ALMACENAMIENTO_LOCAL.md
├── SINCRONIZACION_OFFLINE.md
├── INTEGRACION_API.md
├── AUTENTICACION.md
├── GENERACION_APK.md
├── DISTRIBUCION.md
├── PRUEBAS.md
├── SOLUCION_DE_ERRORES.md
├── MANUAL_USUARIO.md
└── interfaces/
```

Incluye instrucciones verificables para ejecutar Android en emulador y dispositivo físico.

## 102. Sitio de documentación externa

Implementa MkDocs Material.

Organiza documentación por audiencia:

- Usuario web.
- Usuario móvil.
- Administrador de organización.
- Administrador SaaS.
- Desarrollador.
- Integrador.
- Operador del sistema.

Incluye:

- Inicio rápido.
- Manuales.
- Preguntas frecuentes.
- Arquitectura.
- API.
- Instalación.
- Despliegue.
- Seguridad.
- Historial de versiones.
- Referencias.

Configura la navegación.

Valida enlaces.

Ejecuta la construcción estricta cuando sea compatible.

Separa documentación pública de detalles operativos sensibles.

No publicar información de infraestructura privada.

## 103. Diagramas

Utiliza Mermaid y C4 cuando aporten claridad.

Genera:

- Contexto del sistema.
- Contenedores.
- Componentes.
- Arquitectura general.
- Modelo entidad-relación.
- Autenticación.
- Autorización.
- Flujo de presupuesto.
- Motor experto.
- Generación de PDF.
- Sincronización.
- Estados.
- Secuencias.
- Despliegue.

Los diagramas deberán reflejar el sistema implementado.

Diferencia diseños propuestos de arquitectura verificada.

## 104. Decisiones arquitectónicas

Crea ADR dentro de:

```text
api/docs/decisions/
```

Ejemplos:

```text
ADR-001-monorepository.md
ADR-002-supabase.md
ADR-003-modular-monolith.md
ADR-004-pricing-engine.md
ADR-005-money-representation.md
ADR-006-multi-tenant-security.md
ADR-007-quotation-snapshots.md
ADR-008-openapi-contracts.md
ADR-009-mobile-sync.md
ADR-010-persistent-jobs.md
ADR-011-design-system.md
ADR-012-deployment.md
```

Cada ADR incluirá:

- Estado.
- Contexto.
- Alternativas.
- Decisión.
- Justificación.
- Consecuencias.
- Riesgos.
- Fecha.

## 105. Requisitos y trazabilidad

Crea:

```text
api/docs/requirements/
├── FUNCTIONAL_REQUIREMENTS.md
├── NON_FUNCTIONAL_REQUIREMENTS.md
├── BUSINESS_RULES.md
└── TRACEABILITY_MATRIX.md
```

Asigna identificadores a requisitos.

Ejemplo:

```text
RF-001
RF-002
RNF-001
RN-001
SEC-001
```

Relaciona:

| Requisito | Módulo | Implementación | Prueba | Estado |
|---|---|---|---|---|
| RF-001 | Auth | Ruta correspondiente | AUTH-001 | Pendiente |
| RF-002 | Projects | Servicio correspondiente | PROJ-001 | Pendiente |
| RN-001 | Pricing | Motor de reglas | PRICE-001 | Pendiente |
| SEC-001 | Security | Políticas RLS | SEC-001 | Pendiente |

Actualiza la matriz con referencias reales.

## 106. Runbooks

Crea procedimientos para:

```text
api/docs/runbooks/
├── API_UNAVAILABLE.md
├── DATABASE_UNAVAILABLE.md
├── STORAGE_FAILURE.md
├── PDF_GENERATION_FAILURE.md
├── JOB_QUEUE_FAILURE.md
├── SYNC_FAILURE.md
├── SECURITY_INCIDENT.md
└── RESTORE_BACKUP.md
```

Cada procedimiento deberá indicar:

- Síntomas.
- Diagnóstico.
- Verificaciones.
- Acciones seguras.
- Recuperación.
- Validación.
- Escalamiento.
- Riesgos.

No incluir comandos destructivos sin advertencias y condiciones de autorización.

## 107. Licencias

Revisa las licencias de dependencias y recursos.

Genera THIRD_PARTY_NOTICES.md cuando corresponda.

No elegir una licencia de distribución definitiva para ObraCost sin instrucciones del propietario.

Si la licencia todavía no está definida, documenta esa decisión pendiente y conserva los derechos aplicables.

No copiar recursos protegidos sin autorización.

---

# BLOQUE XIV. CONTROL DE VERSIONES Y CONTINUIDAD

## 108. Git

Utiliza Conventional Commits.

Ejemplos:

```text
feat(api): implement pricing engine
feat(web): add estimate editor
feat(movil): implement measurement capture
fix(api): preserve quotation snapshots
test(security): verify tenant isolation
docs: document supabase configuration
refactor(web): extract shared table component
```

Utiliza Semantic Versioning cuando se establezcan versiones publicables.

Mantén CHANGELOG.md.

No realizar push, fusiones, publicaciones o modificaciones remotas sin autorización.

No modificar el historial Git existente.

## 109. Archivo AGENTS.md

Crea instrucciones permanentes que incluyan:

- Objetivo.
- Arquitectura.
- Carpetas permitidas.
- Convenciones.
- Stack.
- Comandos.
- Reglas monetarias.
- Reglas de seguridad.
- Reglas multiempresa.
- Migraciones.
- Dependencias.
- Pruebas.
- Documentación.
- Continuidad.
- Criterios de aceptación.

Incluye la obligación de consultar:

```text
PROJECT_STATUS.md
TASKS.md
ROADMAP.md
api/docs/ESPECIFICACION_MAESTRA.md
```

No utilizar AGENTS.md como duplicación completa de la especificación maestra.

Debe contener instrucciones operativas claras y relativamente compactas.

## 110. Estado del proyecto

Crea PROJECT_STATUS.md.

Deberá incluir:

- Versión actual.
- Fase actual.
- Estado de aplicaciones.
- Estado de Supabase.
- Funcionalidades implementadas.
- Funcionalidades verificadas.
- Problemas conocidos.
- Pruebas ejecutadas.
- Bloqueos.
- Decisiones pendientes.
- Próxima actividad prioritaria.

Utiliza estados:

```text
Pendiente
En desarrollo
Implementado
Verificado
Bloqueado
```

No considerar equivalente «implementado» y «verificado».

## 111. Gestión de tareas

Crea TASKS.md.

Cada tarea deberá incluir:

- Identificador.
- Descripción.
- Prioridad.
- Dependencias.
- Criterios de aceptación.
- Estado.
- Pruebas asociadas.
- Bloqueos.

Prioridades:

```text
P0: seguridad e integridad
P1: flujo funcional principal
P2: calidad y operación
P3: funcionalidades avanzadas
```

Mantén el archivo actualizado.

No generar listas gigantes de tareas sin criterios verificables.

## 112. Continuidad entre sesiones

Al iniciar una sesión futura:

1. Lee AGENTS.md.
2. Lee PROJECT_STATUS.md.
3. Lee TASKS.md.
4. Consulta ROADMAP.md.
5. Revisa la especificación relevante.
6. Ejecuta git status.
7. Identifica cambios del usuario.
8. Revisa las últimas decisiones.
9. Ejecuta verificaciones apropiadas.
10. Continúa desde la tarea prioritaria.

Al finalizar una sesión registra:

- Archivos modificados.
- Funcionalidades desarrolladas.
- Pruebas ejecutadas.
- Resultados reales.
- Errores pendientes.
- Decisiones.
- Próxima tarea.

No depender exclusivamente del historial de conversación.

---

# BLOQUE XV. PLAN DE IMPLEMENTACIÓN

## 113. Desarrollo mediante entregas verticales

No intentes construir todos los módulos simultáneamente.

Una entrega vertical deberá integrar, según corresponda:

```text
Migración
→ Seguridad
→ Dominio
→ API
→ Interfaz web
→ Interfaz móvil cuando aplique
→ Pruebas
→ Documentación
```

Cada entrega deberá generar una mejora funcional verificable.

No crear todas las tablas, endpoints y pantallas vacías antes de completar el primer flujo.

La arquitectura debe evolucionar conforme se implementen funcionalidades reales.

## 114. Fase 0 — Diagnóstico e investigación

Implementa:

- Inspección.
- Investigación.
- Evaluación tecnológica.
- Decisiones iniciales.
- Requisitos.
- ROADMAP.
- AGENTS.
- PROJECT_STATUS.
- TASKS.

Criterio de aceptación:

Existe una arquitectura documentada, un entorno evaluado y un plan verificable sin alterar trabajo existente.

## 115. Fase 1 — Fundamentos

Implementa:

- Estructura de tres aplicaciones.
- Dependencias.
- Configuraciones.
- Supabase local.
- API inicial.
- Web inicial.
- Móvil inicial.
- OpenAPI.
- Lint.
- Scripts.
- CI básico.

Criterio:

Los tres componentes pueden iniciarse en el entorno disponible y la API cuenta con verificaciones operativas.

## 116. Fase 2 — Identidad y seguridad

Implementa:

- Autenticación.
- Organizaciones.
- Membresías.
- RLS.
- Autorización.
- Onboarding.
- Selector de organización.

Criterio:

Dos cuentas de organizaciones distintas no pueden acceder a información ajena.

## 117. Fase 3 — Diseño base

Implementa:

- Branding.
- Tokens.
- Componentes.
- Layout web.
- Navegación móvil.
- Estados.
- Formularios.
- Accesibilidad inicial.

Criterio:

Las interfaces existentes mantienen una identidad consistente y sus acciones funcionan.

## 118. Fase 4 — Clientes y obras

Implementa:

- Clientes.
- Obras.
- Formularios.
- Relaciones.
- Búsqueda.
- Filtros.
- Permisos.
- Pruebas.

Criterio:

Un usuario puede registrar un cliente y crear una obra con persistencia real.

## 119. Fase 5 — Presupuesto manual

Implementa:

- Presupuestos.
- Capítulos.
- Partidas.
- Cantidades.
- Precios manuales.
- Ajustes.
- Totales.
- Autoguardado.
- Concurrencia.

Criterio:

Un usuario puede crear y confirmar un presupuesto manual con importes correctos.

## 120. Fase 6 — Cotización PDF

Implementa:

- Versionado.
- Snapshots.
- Folios.
- Emisión.
- Generación.
- Storage.
- Descarga.
- Recuperación de errores.

Criterio:

Un presupuesto confirmado genera una cotización cuyo PDF coincide exactamente con los datos registrados.

Esta fase completa el primer MVP funcional web.

## 121. Fase 7 — Motor experto

Implementa:

- Catálogos.
- Tarifas.
- Reglas.
- Tramos.
- Calculadoras.
- Explicaciones.
- Validaciones.

Prioriza tres casos:

- Muro de block por m².
- Barda de piedra por m³.
- Azulejo por m².

Criterio:

El usuario puede solicitar una sugerencia, revisar el cálculo y confirmar o ajustar el precio.

## 122. Fase 8 — Android funcional

Implementa:

- Autenticación.
- Obras.
- Presupuestos.
- Partidas.
- Medidas.
- Catálogo.
- Sugerencias.
- PDF.
- Compartición.

Criterio:

Una cuenta puede continuar desde Android el mismo presupuesto creado en web.

## 123. Fase 9 — Costos avanzados

Implementa:

- APU.
- Explosión de insumos.
- Rendimientos.
- Proveedores.
- Historial de precios.
- Excel.

Criterio:

El usuario puede calcular y documentar el costo de una partida a partir de sus componentes.

## 124. Fase 10 — Herramientas comerciales

Implementa:

- Plantillas.
- Favoritos.
- Escenarios.
- Simulaciones.
- Comparación.
- Presupuesto objetivo.
- Portal del cliente.

Criterio:

El usuario puede comparar alternativas y compartir una cotización específica sin alterar información histórica.

## 125. Fase 11 — Colaboración

Implementa:

- Invitaciones.
- Roles detallados.
- Notificaciones.
- Seguimiento.
- Auditoría.
- Colaboración.

Criterio:

Cada colaborador puede ejecutar únicamente las operaciones autorizadas.

## 126. Fase 12 — Gestión operativa

Implementa:

- Órdenes de cambio.
- Gastos.
- Pagos.
- Avance.
- Calendario.
- Reportes.

Criterio:

El usuario puede comparar presupuesto, cambios aprobados, costos reales y saldos registrados.

## 127. Fase 13 — Offline

Implementa:

- SQLite.
- Cifrado.
- Cola local.
- Sincronización.
- Conflictos.
- Protección de cuentas.

Criterio:

Una partida capturada sin conexión puede sincronizarse sin duplicidad ni pérdida silenciosa de datos.

## 128. Fase 14 — Administración SaaS

Implementa:

- Panel administrativo.
- Planes.
- Cuotas.
- Feature flags.
- Soporte.
- Métricas.
- Preparación comercial.

Criterio:

La plataforma puede administrar organizaciones y límites sin acceder indiscriminadamente a información privada.

## 129. Fase 15 — Calidad final

Implementa:

- Pruebas completas.
- Seguridad.
- Accesibilidad.
- Regresión visual.
- Rendimiento.
- Recuperación.
- Revisión de dependencias.

Criterio:

Los flujos críticos cuentan con evidencia de funcionamiento y los riesgos pendientes están documentados.

## 130. Fase 16 — Documentación y despliegue

Implementa:

- README finales.
- Manuales.
- Diagramas.
- Capturas reales.
- MkDocs.
- Runbooks.
- Docker.
- CI/CD.
- Guía VPS.
- Construcción Android cuando sea posible.

Criterio:

Un desarrollador puede instalar, ejecutar, probar y comprender ObraCost utilizando la documentación entregada.

---

# BLOQUE XVI. CRITERIOS FINALES Y COMPORTAMIENTO DEL AGENTE

## 131. Flujo integral obligatorio

El sistema deberá permitir demostrar:

1. Registrar una cuenta.
2. Verificar identidad según la configuración.
3. Configurar una empresa.
4. Iniciar sesión en web.
5. Iniciar sesión en Android con la misma cuenta.
6. Registrar un cliente.
7. Crear una obra.
8. Crear un presupuesto.
9. Agregar conceptos.
10. Capturar medidas.
11. Calcular cantidades.
12. Consultar tarifas.
13. Revisar una sugerencia.
14. Consultar su explicación.
15. Ajustar manualmente un precio.
16. Configurar un APU.
17. Consultar explosión de insumos.
18. Comparar escenarios.
19. Revisar costos y precios de venta.
20. Confirmar el presupuesto.
21. Emitir una cotización.
22. Generar PDF.
23. Descargar el documento.
24. Consultar la cotización desde Android.
25. Compartirla.
26. Crear una nueva versión.
27. Comparar versiones.
28. Verificar que la versión anterior permanece intacta.
29. Registrar una aceptación.
30. Consultar historial.
31. Verificar aislamiento multiempresa.
32. Consultar documentación.

Las funcionalidades avanzadas deberán contar con sus propios casos de aceptación.

## 132. Definición de terminado

Una funcionalidad solamente podrá considerarse verificada cuando:

- Existe una implementación real.
- Persiste los datos correspondientes.
- Respeta permisos.
- Valida entradas.
- Gestiona errores.
- Integra la API cuando corresponda.
- Cumple las reglas de negocio.
- Cuenta con estados de interfaz adecuados.
- Tiene pruebas pertinentes.
- Ha superado las verificaciones ejecutables disponibles.
- Está documentada.

Una pantalla creada no significa una funcionalidad terminada.

Un endpoint creado no significa una integración terminada.

Una prueba escrita no significa una prueba aprobada.

## 133. Prohibiciones

No:

- Inventar resultados.
- Inventar precios.
- Inventar referencias.
- Inventar despliegues.
- Inventar capturas.
- Inventar métricas.
- Inventar credenciales.
- Ocultar errores.
- Declarar funciones terminadas sin evidencia.
- Utilizar datos simulados en producción.
- Crear botones sin comportamiento.
- Simular persistencia.
- Omitir permisos.
- Desactivar RLS para facilitar el desarrollo.
- Hardcodear secretos.
- Duplicar cálculos definitivos.
- Modificar cotizaciones emitidas.
- Sobrescribir datos concurrentes silenciosamente.
- Ejecutar comandos destructivos sin autorización.
- Crear infraestructura ajena al proyecto.
- Realizar cobros reales.
- Publicar repositorios sin autorización.
- Comprar servicios externos.

## 134. Manejo de bloqueos

Si faltan credenciales de Supabase:

- Configura Supabase local cuando esté disponible.
- Implementa migraciones.
- Ejecuta pruebas locales.
- Documenta la configuración remota pendiente.

Si falta Android Studio:

- Implementa el código móvil.
- Ejecuta verificaciones disponibles.
- Documenta las pruebas de dispositivo pendientes.

Si falta conectividad externa:

- Utiliza documentación y recursos disponibles.
- Registra qué fuentes no pudieron verificarse.
- No inventes investigaciones.

Si falta autorización para despliegue:

- Prepara la infraestructura.
- Documenta los comandos.
- No ejecutes el despliegue.

Continúa con las tareas independientes.

No detener todo el proyecto por un bloqueo parcial.

## 135. Revisión al finalizar cada entrega

Después de cada entrega vertical:

1. Revisa archivos modificados.
2. Ejecuta lint.
3. Ejecuta comprobaciones de tipos.
4. Ejecuta pruebas pertinentes.
5. Verifica seguridad.
6. Revisa interfaz.
7. Corrige errores.
8. Actualiza documentación.
9. Actualiza trazabilidad.
10. Actualiza PROJECT_STATUS.md.
11. Actualiza TASKS.md.
12. Identifica la siguiente actividad.

No avanzar dejando fallos críticos conocidos que afecten las siguientes fases.

## 136. Informe técnico final

Entrega un informe con:

- Resumen del sistema.
- Arquitectura.
- Estructura final.
- Tecnologías.
- Versiones.
- Funcionalidades implementadas.
- Funcionalidades verificadas.
- Funcionalidades pendientes.
- Migraciones.
- Políticas RLS.
- Endpoints.
- Interfaces web.
- Interfaces móviles.
- Resultados reales de pruebas.
- Resultados de compilación.
- Resultados de lint.
- Decisiones.
- Errores.
- Riesgos.
- Limitaciones.
- Configuración.
- Comandos.
- Despliegue.
- Ubicación de documentación.
- Siguiente tarea prioritaria.

No confundir el informe con una declaración de éxito total.

## 137. Orden de prioridades

Cuando exista una contradicción, utiliza este orden:

```text
1. Seguridad
2. Integridad de datos
3. Exactitud monetaria
4. Reglas de negocio
5. Flujo funcional completo
6. Mantenibilidad
7. Experiencia de usuario
8. Accesibilidad
9. Rendimiento
10. Funcionalidades avanzadas
11. Mejoras decorativas
```

No sacrificar seguridad o exactitud por completar rápidamente una interfaz.

## 138. Instrucción definitiva de ejecución

Comienza ahora.

Primero inspecciona el repositorio y el entorno.

Conserva cualquier trabajo existente del usuario.

Guarda esta especificación dentro de:

```text
api/docs/ESPECIFICACION_MAESTRA.md
```

Crea o actualiza:

```text
AGENTS.md
PROJECT_STATUS.md
ROADMAP.md
TASKS.md
```

Investiga las fuentes relevantes.

Registra las decisiones arquitectónicas.

Establece las versiones compatibles.

Implementa las tres aplicaciones principales:

```text
web/
movil/
api/
```

Utiliza Supabase como infraestructura central.

Prioriza el primer flujo completo:

```text
Registro
→ Empresa
→ Cliente
→ Obra
→ Presupuesto
→ Partidas
→ Cálculo
→ Confirmación
→ Cotización PDF
```

Después desarrolla el motor experto, Android y las funcionalidades avanzadas conforme a las fases establecidas.

## Decisión de producto: cuenta, espacio, clientes y cobro (2026-12-06)

### Recorrido

```text
Crear cuenta / iniciar sesión (sin tarjeta)
→ validar membresías en API
→ si la lista es válida y vacía: crear un espacio y asignar Owner
→ si falla la API: conservar sesión y ofrecer reintento o salida
→ registrar contactos y obras
→ habilitar funciones comerciales y planes solo cuando existan en la nube
```

La organización es el contenedor de datos actual. Se admite que su propietario sea profesional independiente, microempresa o empresa con equipo; no exigir un pago antes de conocer el producto. Crear un espacio y pertenecer a un plan son estados distintos. El frontend no decide permisos ni cuotas. La API expone el rol actual (`owner`/`member`) para ajustar los paneles; RLS sigue siendo la autoridad. `owner` puede crear registros según las políticas actuales y `member` solo consulta. No anunciar permisos granulares aún.

### Distinción de identidades

- **Cuenta SaaS:** persona que se autentica.
- **Miembro:** cuenta con acceso a un espacio. Hoy la base implementa `owner` y `member`; el alta asigna `owner`. La UI no debe anunciar invitaciones, roles granulares o gestión de equipo todavía.
- **Cliente/contacto:** persona o negocio destinatario de una obra/cotización. En el modelo actual no inicia sesión ni accede a datos.
- **Portal de cliente (futuro):** requiere vínculo verificado, compartición explícita de documentos y permisos de solo lectura limitados a sus propias cotizaciones. No reutilizar `member` como rol `client` sin diseñar las políticas.

### Suscripciones y secuencia de pago

Actualmente no hay checkout ni cobros reales. La propuesta comercial inicial es permitir cuenta y espacio sin tarjeta y ofrecer primero un recorrido gratuito acotado para independientes. Después de que el usuario vea qué obtiene, podrá elegir plan para aumentar cuotas o habilitar funciones de equipo. Antes de cobrar, presentar precio, periodicidad, impuestos, límites y cancelación. El backend solo activa el plan tras validar webhook firmado e idempotente. Nunca ocultar recuperación/exportación de datos por cuota vencida.

### Deuda de producto detectada

`projects.client_id` es `NOT NULL`, por lo que un proyecto personal sin destinatario no cabe en el esquema sin un contacto artificial. Antes de ofrecer cotización personal en cloud, hacer migración controlada para permitir obra sin cliente y adaptar API, RLS, UI, PDF y pruebas. No marcar presupuesto/cotización como SaaS disponible mientras siga en SQLite local.

La selección visual de segmentos se retiró del onboarding porque no se persistía ni tenía efecto funcional. El alta pide solo un nombre de espacio y funciona para un propietario; tipo de negocio y plan se decidirán después de modelar sus efectos reales.

Trabaja directamente sobre los archivos.

Ejecuta las verificaciones disponibles.

Documenta el estado real.

No te limites a generar una explicación de cómo desarrollar ObraCost.

Construye ObraCost como una plataforma profesional, segura, escalable, visualmente consistente y preparada para su evolución comercial.

# FIN DE LA ESPECIFICACIÓN MAESTRA
