# Investigación técnica inicial

Se priorizó una API única con contratos FastAPI y lógica monetaria Decimal. Para persistencia se implementaron políticas de membresía en PostgreSQL y la API usa el token del usuario para que PostgREST aplique RLS. Expo gestiona el conjunto de dependencias nativas de Android. Vite compila la aplicación web por separado.

Consulta REFERENCES.md y TECHNOLOGY_EVALUATION.md. La verificación integral de Supabase, las dependencias de fases futuras y las pruebas de dispositivo siguen pendientes.

Revisión de producto (2026-12-06): se simplificó el alta para independientes y negocios pequeños; el tipo de cliente de obra se separa de las cuentas miembro. La lista de espacios ahora expone `owner`/`member` desde la API para que la interfaz ajuste sus acciones, pero RLS conserva la autoridad. El proyecto sin contacto y las invitaciones requieren cambios posteriores de esquema/permisos.
