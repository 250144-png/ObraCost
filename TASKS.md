# Tareas

| ID | Prioridad | Entrega | Criterio y evidencia | Estado |
|---|---|---|---|---|
| FND-01 | P1 | Arranque y diseño de aplicaciones | Navegador y Samsung abren ObraCost con la misma API local. | Verificado localmente |
| SEC-01 | P0 | Identidad y aislamiento real en Supabase | Dos sesiones Auth reales no pueden leer ni modificar datos ajenos. API con JWT por usuario; web y móvil pueden autenticar. Falta verificar dos cuentas reales. | Parcial: acceso web/móvil a empresas, clientes y obras; faltan pruebas multiusuario |
| DB-01 | P0 | Conciliar historial remoto de migraciones | Las tres migraciones locales aparecen como aplicadas antes de volver a usar `supabase db push`. El SQL Editor no genera el historial del CLI. | Pendiente |
| WEB-01 | P1 | Clientes y obras persistentes | Acceso con Supabase Auth antes de abrir el panel, crear cuenta y recuperación/cambio de contraseña; módulo cloud de espacios/clientes/obras. | Espacio UrbanoTech ya creado como `owner`. Onboarding exige espacio solo después de respuesta válida sin membresía; error de API conserva sesión y permite reintentar. Falta validar con cuentas reales distintas. |
| WEB-02 | P1 | Publicación web | Web accesible en producción con API, autenticación y navegación comprobadas. | Web desplegada (`63adca82-d045-4bf3-bc89-6ede92d9632a`) y API de roles desplegada (`c5096f50-2aa8-4d76-8c28-04ce1e18abdb`); el dominio sirve el bundle nuevo con HTTP 200. API `/health` responde `{"status":"ok"}`, rutas cloud 401 sin sesión. Pendiente revalidar login y CRUD reales desde navegador. |
| EST-01 | P1 | Presupuesto y PDF versionado | Cotización anterior queda intacta tras editar una partida. Guardado y PDF probados en web y Android. | Verificado localmente |
| EXP-01 | P1 | Tarifas propias y sugerencias | Coincidencia, tramos, desglose y recálculo probados con muro de block. Validación comercial por familia pendiente. | Verificado localmente |
| MOB-01 | P1 | Android en dispositivo | Samsung edita y comparte en Expo Go. Supabase Auth y API de empresas/clientes/obras ya integrados; falta probar la sesión real en dispositivo. | Parcial: tarifas y presupuestos siguen locales |
| BILL-01 | P1 | Cuenta personal y proyectos propios | Permitir obras sin contacto cliente, con RLS, migración, API, edición y cotización PDF probadas. | Pendiente: `projects.client_id` aún es obligatorio. |
| TEAM-01 | P1 | Acceso de trabajadores | Invitar, aceptar, listar, cambiar rol y revocar; validar cada acción en API/RLS con más de una organización. | Pendiente: el esquema solo tiene `owner`/`member`; sin panel ni invitaciones. |
| PORTAL-01 | P2 | Acceso de cliente a propuesta | Compartir solo cotizaciones seleccionadas con autenticación, permisos revocables y registro de acceso. | Pendiente: el cliente actual es solo contacto. |
| BILLING-01 | P2 | Planes y pagos SaaS | Definir precios y límites, checkout, webhooks firmados/idempotentes, cancelación y exportación tras impago. | Pendiente: no existe checkout ni cobro real. |
| OPS-01 | P2 | Lanzamiento comercial | Producción multiempresa, APU, colaboración, offline, planes y CI/CD. | Parcial: web y API publicadas; cotizaciones, tarifas y PDFs cloud, aislamiento multiusuario, APU, colaboración, offline, planes y CI/CD faltan. |
