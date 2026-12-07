# ObraCost

Antes de editar, revisa PROJECT_STATUS.md, TASKS.md, ROADMAP.md, api/docs/ESPECIFICACION_MAESTRA.md y git status. Conserva los cambios existentes.

La raíz contiene tres aplicaciones: web, movil y api. La API es el monolito modular y la autoridad de los importes. Usa Decimal y contratos decimales en texto para los importes. Las cotizaciones emitidas requieren snapshots inmutables. Supabase Auth identifica al usuario, y las políticas RLS deben comprobar membresía y permisos en cada organización. Añade cambios de esquema mediante migraciones y verifica con dos organizaciones distintas.

Ejecuta pytest y Ruff en api, lint y build en web, y tsc y exportación en movil según el alcance del cambio. Actualiza estado, tareas y evidencia al cerrar cada entrega. Los cambios remotos y despliegues requieren autorización.
