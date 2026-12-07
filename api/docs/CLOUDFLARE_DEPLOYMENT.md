# Publicación de la API en Cloudflare Workers

## Alcance que puede publicarse hoy

La API FastAPI expone cálculo preliminar y operaciones de empresas, clientes y obras con Supabase Auth y RLS. El módulo SQLite se mantiene solo para el piloto local; al iniciar la API sin `OBRACOST_LOCAL_WORKSPACE=1`, sus rutas no se registran. Los PDFs y presupuestos completos todavía no están implementados en la API cloud.

`app/cloudflare_entry.py` es el punto de entrada ASGI para Python Workers. Lee `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` de los secretos del Worker recibidos en el scope ASGI. El modo Worker acepta cualquier origen web porque las operaciones con datos requieren bearer JWT y Supabase aplica RLS.

En producción, las consultas REST a Supabase usan `workers.fetch` (Fetch API de Cloudflare) porque Python Workers no permite resolver dominios ni abrir conexiones TCP mediante el transporte de sockets de `httpx`. `httpx` se conserva para el entorno local.

## Configuración del Worker

El subdominio de la cuenta es `obracost.workers.dev`. `wrangler.jsonc` configura el Worker `obracost-api`, habilita Workers Python y el origen CORS. Los secretos Supabase se cargan en Cloudflare por separado. El punto de entrada mantiene deshabilitado el módulo local.

Desde esta carpeta, instala [uv](https://docs.astral.sh/uv/getting-started/installation/) si PowerShell no reconoce el comando, reabre la terminal, sincroniza las dependencias con `uv sync --locked` y ejecuta `uv run pywrangler dev` para desarrollo. Para publicar, configura los secretos `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` del Worker y ejecuta `uv run pywrangler deploy`. El paso de sincronización genera `python_modules/`, que está ignorado por Git. Nunca subas `api/.env` ni `.dev.vars` al repositorio.

En el entorno de desarrollo de ObraCost (6 de diciembre de 2026), `uv` no estaba en PATH pero el paquete generado existía; se publicó la versión de producción con `npx wrangler deploy` desde `api/`. Para una clonación nueva y despliegues futuros se requiere instalar uv para generar los módulos Python antes de invocar Wrangler.

Despliegue UX/roles de esta revisión: API `c5096f50-2aa8-4d76-8c28-04ce1e18abdb`, web `63adca82-d045-4bf3-bc89-6ede92d9632a`. Health API `200`; endpoint de membresías sin JWT `401`, esperado.

El Worker conserva `https://obracost-api.obracost.workers.dev` como dirección directa. En producción, Cloudflare enruta `https://obracost.chispareto.tech/api/*` al mismo Worker con la ruta del request intacta; por eso `/api/v1/...` funciona bajo ese dominio sin una traducción de prefijo. La web usa el origen `https://obracost.chispareto.tech` como base y añade `/api/v1`. Se comprobó la ruta con `/api/v1/organizations` (401 sin sesión, esperado) y una solicitud CORS OPTIONS (200).

La web puede configurar `VITE_CLOUD_API_URL` para apuntar a este Worker. Si no se define, el build de producción usa el origen actual de la página y el build de desarrollo usa la URL `workers.dev`. `VITE_API_URL` queda separado para el piloto local de presupuestos.

La configuración de `obracost-api` debe mantener `OBRACOST_CLOUDFLARE=1` para elegir el cliente REST Fetch en producción. El secreto solo cambia el transporte; la API conserva la sesión del usuario como bearer token y Supabase sigue aplicando RLS.

## Límites de la integración

- Las cotizaciones, las tarifas y sus PDFs siguen en el almacenamiento SQLite local. No se exponen en el Worker.
- La app móvil todavía consume `/api/v1/local`; configurar solo la URL del Worker no basta para migrar sus flujos.
- La publicación de Python Workers se apoya actualmente en `pywrangler`. El CLI `cf` aún no tiene definido por completo el flujo de preparación de dependencias Python; confirmar soporte de build antes de elegirlo para el deploy.
- `ReportLab` se importa únicamente al registrar el router local y no forma parte del Worker cloud.
