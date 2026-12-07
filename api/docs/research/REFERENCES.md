# Fuentes consultadas

Consulta: 2026-12-06. Usadas para arquitectura, seguridad, estimación y UX; no implican afiliación ni adopción de código o precios externos.

## Autenticación y UX

- [Supabase Auth — Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls). Site URL y allowlist de redirects; el destino enviado por `redirectTo` debe estar permitido. La página se actualizó el 30 de octubre de 2026.
- [Supabase Auth — General configuration](https://supabase.com/docs/guides/auth/general-configuration). Referencia de confirmación de correo y configuración del proveedor.
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security). Políticas como barrera de acceso a cada organización, además de comprobar sesión.
- [W3C WCAG 2.2 — Error Identification (3.3.1)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification). Errores detectables deben describirse en texto y asociarse con aquello que el usuario debe corregir.
- [USWDS — Sign-in form](https://designsystem.digital.gov/templates/sign-in-form/). Referencia para jerarquía, etiquetas y manejo simple del ingreso.
- [Clerk — Organizations overview](https://clerk.com/docs/guides/organizations/overview). Referencia de contexto de organización, membresía, roles y permisos; el concepto se estudió, no se incorporó su SDK.

## Construcción y estimación

- [Procore Estimating](https://www.procore.com/estimating). Referencia del continuo entre estimación, oferta, contrato y finanzas.
- [Procore — Estimating user guide](https://support.procore.com/products/online/user-guide/project-level/estimating). Catálogo y conceptos vinculados al presupuesto.
- [CYPE México — Generador de precios](https://mexico.generadordeprecios.info/obra_nueva/index.html). Ejemplo de conceptos parametrizados; no se copian importes al catálogo ObraCost.
- [OpenConstructionERP](https://github.com/datadrivenconstruction/OpenConstructionERP). Repositorio open source para estimación y mediciones BOQ. Revisar AGPL-3.0 antes de incorporar cualquier componente; aquí se usó solo como referencia de alcance.
- [Kwantflow](https://github.com/muicci/kwantflow). Comparador de flujo local-first para estimaciones y propuestas.
- [Quotation Management System](https://github.com/henlenw/quotation-management-system). Comparador de cotizador de pequeño negocio y propuesta imprimible.

## Desarrollo

- [FastAPI full-stack template](https://github.com/fastapi/full-stack-fastapi-template). Separación del cliente y API; no se adoptó su implementación de autenticación.
- [Expo — Create a project](https://docs.expo.dev/get-started/create-a-project/). Referencia para inicializar el proyecto móvil.
- [Vite — Getting Started](https://vite.dev/guide/). Referencia del desarrollo/compilación web.

La evaluación de precios, planes comerciales, licencias de posibles dependencias y validación con usuarios de obra siguen pendientes. Las páginas de producto no son evidencia de resultados obtenidos por ObraCost.
