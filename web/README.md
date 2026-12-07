# ObraCost Web

Cliente React + TypeScript para el piloto local y el espacio SaaS de ObraCost.

## Desarrollo

```powershell
npm ci
npm run dev
```

Vite inicia en `http://localhost:5173`. Configura `web/.env.local` a partir de `.env.example` y reinicia Vite después de editar variables.

## Servicios

- `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabase Auth del usuario. Usa solo la clave publicable.
- `VITE_CLOUD_API_URL`: URL base de la API de Cloudflare para empresas, clientes y obras. En producción se usa el mismo origen de la web (`https://obracost.chispareto.tech`), con `/api/*` dirigido al Worker `obracost-api`. En desarrollo, el valor predeterminado es `https://obracost-api.obracost.workers.dev`.
- `VITE_API_URL`: API local para presupuestos, partidas, tarifas y PDFs. Por defecto: `http://127.0.0.1:8020`.
- `VITE_AUTH_REDIRECT_URL`: destino de registro y recuperación por correo. Debe estar permitido en Supabase Auth.
- `VITE_GOOGLE_OAUTH_ENABLED`: muestra el acceso con Google solo cuando el proveedor está configurado.

El espacio SaaS requiere sesión y valida las membresías en la API con RLS de Supabase. Si una cuenta no pertenece todavía a un espacio, el flujo solicita crear uno; un error de red se muestra como error recuperable y no se confunde con una cuenta sin empresa. Crear cuenta y espacio no requiere pago: no hay checkout ni suscripciones activas.

El propietario puede registrar clientes y obras. En el modelo actual, los clientes son contactos de cotización, no cuentas de acceso; las invitaciones, roles granulares y el portal del cliente todavía no están implementados. Los planes futuros no deben bloquear el acceso gratuito ni el alta antes de explicar sus límites.

El piloto local requiere iniciar la API con `OBRACOST_LOCAL_WORKSPACE=1`; sus datos se guardan en SQLite y no se sincronizan con el Worker. En producción, los módulos locales no se muestran como funciones SaaS disponibles.

## Comprobaciones

```powershell
npm run lint
npm run build
```
