<p align="center">
  <img src="web/public/obracost-logo.svg" alt="ObraCost" width="360">
</p>

# ObraCost

Espacio web y móvil para organizar obras, clientes y presupuestos de construcción. ObraCost está pensado para profesionales independientes, microempresas y equipos que necesitan calcular partidas, mantener sus propios precios sugeridos y presentar cotizaciones claras.

<p align="center">
  <img alt="Web" src="https://img.shields.io/badge/Web-React%20%2B%20TypeScript-2563EB?style=for-the-badge&logo=react&logoColor=white">
  <img alt="API" src="https://img.shields.io/badge/API-FastAPI-0F766E?style=for-the-badge&logo=fastapi&logoColor=white">
  <img alt="Datos" src="https://img.shields.io/badge/Datos-Supabase-168B72?style=for-the-badge&logo=supabase&logoColor=white">
  <img alt="Despliegue" src="https://img.shields.io/badge/Web%20y%20API-Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white">
  <img alt="Móvil" src="https://img.shields.io/badge/Móvil-React%20Native-2563EB?style=for-the-badge&logo=expo&logoColor=white">
</p>

## Abrir ObraCost

- **Web:** [obracost.chispareto.tech](https://obracost.chispareto.tech). Inicia sesión o crea una cuenta y registra un espacio de trabajo para continuar.
- **API:** [obracost-api.obracost.workers.dev/health](https://obracost-api.obracost.workers.dev/health). En el dominio principal, Cloudflare enruta las rutas bajo `/api/*` al Worker.
- **Desarrollo web:** desde `web/`, ejecuta `npm ci` y `npm run dev`.
- **Desarrollo de API:** desde `api/`, configura el entorno según `.env.example`, ejecuta `uv sync --locked` y `uv run uvicorn app.main:app --host 127.0.0.1 --port 8020 --reload`.
- **Desarrollo móvil:** desde `movil/`, ejecuta `npm ci` y `npm start`.

## Recorrido actual

1. La persona crea una cuenta o inicia sesión con Supabase Auth.
2. ObraCost valida sus espacios en la API. Si no tiene ninguno, debe crear uno para entrar; puede nombrarlo con su nombre o el de su negocio.
3. El usuario que crea el espacio queda como propietario y registra contactos y obras. Los miembros actuales pueden consultar; aún no hay invitaciones ni más permisos.
4. Los contactos de una cotización no necesitan cuenta. No hay todavía invitaciones a trabajadores ni un portal de clientes.

Crear una cuenta y un espacio no requiere pago. ObraCost aún no procesa suscripciones ni pagos. La web publicada ofrece el módulo SaaS de espacios, clientes y obras. Las cotizaciones, tarifas y PDF siguen en el piloto local y no se sincronizan con la nube.

## Funciones

- Inicio de sesión, registro, recuperación de contraseña y acceso con Google sujeto a la configuración del proveedor.
- Espacios multiempresa, consulta de membresías y controles de acceso con Supabase RLS.
- Registro de clientes/contactos y obras en Supabase mediante la API autenticada.
- Catálogo de ocho familias de construcción y reglas locales para sugerir precios por concepto, unidad, alcance, especificación y cantidad.
- Cálculo de cantidades, ajustes, versiones de cotización y PDF en el piloto local.
- Aplicación móvil React Native en desarrollo, conectada a los contratos de la API según el entorno.

## Tecnología y estructura

| Ruta | Contenido |
| --- | --- |
| `web/` | Aplicación React y TypeScript, autenticación y panel web. |
| `api/` | FastAPI, reglas del estimador, API cloud, migraciones y documentación. |
| `api/supabase/` | Esquema SQL, políticas RLS y pruebas de base de datos. |
| `movil/` | Aplicación Android/iOS con Expo y React Native. |
| `docs/` | Material gráfico y guías del producto. |
| `PROJECT_STATUS.md` | Estado y evidencia de la entrega. |
| `TASKS.md` / `ROADMAP.md` | Pendientes y secuencia de implementación. |

## Configuración local

Usa las plantillas `.env.example` para configurar `api/.env`, `web/.env.local` y `movil/.env`. La web solo debe recibir la URL de Supabase y la clave publicable. Nunca guardes `sb_secret_...` ni claves `service_role` en clientes web/móvil o en Git.

El piloto local de presupuestos se habilita solo con `OBRACOST_LOCAL_WORKSPACE=1`. Sus datos viven en `api/.local/obracost.sqlite3`. La API cloud usa el JWT de la sesión del usuario y Supabase RLS; no comparte las credenciales de servicio con el navegador.

## Comprobaciones

Desde `web/`:

```powershell
npm run lint
npm run build
```

Desde `api/`:

```powershell
uv run pytest
uv run ruff check .
```

Consulta [el estado del proyecto](PROJECT_STATUS.md), [tareas pendientes](TASKS.md), [hoja de ruta](ROADMAP.md), [especificación maestra](api/docs/ESPECIFICACION_MAESTRA.md), [despliegue de Cloudflare](api/docs/CLOUDFLARE_DEPLOYMENT.md) y [referencias de investigación](api/docs/research/REFERENCES.md).
