# Estado de ObraCost

Versión 0.2.0. Web publicada en Cloudflare Workers el 6 de diciembre de 2026; piloto local verificado.

| Área | Estado | Evidencia |
|---|---|---|
| Interfaz y marca | Verificada en compilación | Isotipo modular C con franjas de costo, en azul marino y naranja; lockups vectoriales claros/oscuros en web e íconos Android regenerables. Aplicado a autenticación, navegación, favicon e inicio móvil. Panel de inicio y flujos locales conservados. Lint/compilación web, TypeScript, lint y exportación Android aprobados. |
| Experiencia web | Publicada con dominio propio; flujo de espacio requerido | Aplicación disponible en `https://obracost.chispareto.tech`. Consulta membresías por API; una lista vacía permite onboarding, un error conserva la sesión y permite reintentar. En producción no aparecen avisos del piloto local ni Presupuestos/Tarifas locales. El bundle actualizado (`index-CZMmN5da.js`) respondió HTTP 200. Worker web `63adca82-d045-4bf3-bc89-6ede92d9632a`. API health `{"status":"ok"}`; `/api/v1/organizations` devuelve `401` sin sesión, como se espera. |
| Empresa UrbanoTech | Registrada y verificada en Supabase | Espacio `UrbanoTech` creado desde una sesión autenticada; el propietario tiene rol `owner`, con RLS y membresía automática. No se registran correo ni identificadores de cuenta en esta documentación. |
| Acceso web | Ajustado con criterios de accesibilidad | Lockup claro/oscuro corregido, contraste alto en título, revelado de contraseña y disposición simplificada para tablets y móvil; cambios basados en [WCAG contraste](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) y [USWDS acceso](https://designsystem.digital.gov/templates/form-templates/sign-in-form/). |
| OAuth con Google | Proveedor configurado; validación real pendiente | Supabase Auth usa `https://obracost.chispareto.tech` como Site URL y permite redirects del dominio. Falta probar el inicio de sesión real y validar que Google Cloud incluya ese origen autorizado. El Client Secret solo reside en Supabase. |
| Presupuesto local | Verificado | Navegador creó cliente, obra, tarifa, partida y cotización. SQLite conserva el presupuesto y los archivos emitidos. Web y Android usan la misma API local. |
| Motor de tarifas | Verificado para el piloto | Coincidencia por concepto, unidad, alcance y especificación. Tramos acumulativos, cálculo decimal y edición de cantidad con recálculo. Plantillas para ocho familias. |
| Cantidades y ajustes | Verificado en API | Cálculo de superficie o volumen; descuento, indirectos e impuesto en ese orden. Los mismos totales se guardan con la versión emitida. |
| Cotización PDF | Verificada | Se inspeccionaron el documento renderizado y el texto extraído. La versión de 32 m² conserva 17,840.00 MXN después de editar la partida y emitir otra por 27,200.00 MXN. |
| Android | Verificado en Samsung SM-A165M | Con ADB inalámbrico y Expo Go se abrió la obra, se editaron 32 → 50 m², se emitió la versión 2 y se abrió el menú nativo de compartir un PDF sin enviarlo. TypeScript, lint y exportación Android aprobados. |
| APK de desarrollo propio | Verificado en Samsung SM-A165M | Gradle ensambló ARM64 con CMake 4.1.2. Se instaló el paquete mx.obracost.app por ADB y se verificó su pantalla de inicio consultando la API local. Sigue usando Metro. |
| Esquema Supabase de producción | Creado y verificado | 11 tablas públicas, RLS en las 11 y 14 políticas; ocho conceptos de obra iniciales. El bucket privado de cotizaciones y su política de lectura están creados. Se aplicó desde el SQL Editor autenticado del proyecto ObraCost. |
| Integración Supabase SaaS | Parcial; API pública, rutas de datos protegidas | La web envía el JWT de Supabase al Worker Cloudflare. El Worker consulta Supabase con Fetch nativo; `/api/v1/organizations` devuelve 401 sin sesión y, con sesión, la API incluye rol `owner`/`member`. Prueba unitaria de la respuesta con rol aprobada; falta revalidar lectura/CRUD en navegador y aislamiento con dos usuarios. Android todavía usa su API configurada localmente. Presupuestos, tarifas y cotizaciones siguen en SQLite y no se sincronizan entre dispositivos. |
| API Cloudflare | Publicada y verificada | Worker Python `obracost-api` disponible en `https://obracost-api.obracost.workers.dev` y en `https://obracost.chispareto.tech/api/*`. Health `200`, preflight CORS `200`, endpoint protegido `401` sin sesión. Versión API `c5096f50-2aa8-4d76-8c28-04ce1e18abdb`. Supabase Auth/JWT/RLS siguen en uso. Cotizaciones completas, tarifas y PDFs siguen solo en SQLite local. |
| Operación comercial | Pendiente | APU, colaboración, offline, permisos avanzados, cobro y despliegue. |

## Revisión del recorrido de cuenta y UX (2026-12-06)

- Onboarding ahora usa el término “espacio de trabajo” y admite con el mismo modelo a profesional independiente, negocio pequeño o empresa. Se eliminó la elección de segmento que solo se guardaba en localStorage y no afectaba el modelo SaaS.
- La validación de membresías distingue “lista vacía” (mostrar creación de espacio) de “falló la API” (conservar sesión, explicar el error, permitir reintentar o cerrar sesión). No se crea un espacio duplicado a causa de una caída temporal.
- Los paneles explican que cliente/contacto no es una cuenta de acceso. Invitaciones y portal de clientes no están disponibles.
- La API devuelve el rol actual por espacio (`owner`/`member`). Los paneles dejan en modo consulta a miembros; la autorización real sigue en RLS de Supabase.
- Recomendación comercial documentada: cuenta y espacio sin tarjeta; mostrar planes cuando el producto cloud tenga funciones, límites y precios concretos. No existen checkout ni cobros activos.
- Hallazgo de esquema: `projects.client_id` es obligatorio, por lo que cotización personal sin cliente necesita una migración. Los presupuestos, tarifas y PDFs cloud no están disponibles aún.
- Investigación y flujo actualizados en README, especificación maestra, reglas de negocio, requisitos funcionales, guía web, competitividad y referencias. Fuentes externas revisadas: Supabase Auth/RLS, WCAG 2.2, Procore, CYPE y repositorios OpenConstructionERP, Kwantflow y Quotation Management System.

La base local está deshabilitada por defecto y requiere OBRACOST_LOCAL_WORKSPACE=1. La API restringe la dirección del cliente, el host y los orígenes de navegador. La prueba física se ejecutó sobre una base separada del espacio de trabajo.

API: 4 pruebas enfocadas en espacios de trabajo pasan y Ruff está limpio. Web: lint, compilación, deploy y comprobación HTTP 200 del bundle en dominio propio. La suite completa API ha reportado 10 fallas conocidas en las rutas del piloto local (respuestas 404 al montar/desmontar rutas según variables de entorno), fuera de este cambio. Android: tipo, lint, bundle, APK y prueba en teléfono. Sigue el aviso de deprecación de Starlette TestClient con HTTPX y el aviso de chunk web de 501 kB.

Siguiente entrega: probar el caso de usuario autenticado sin empresa y el CRUD con dos usuarios reales; conciliar el historial remoto de migraciones y migrar presupuestos, tarifas y snapshots al almacenamiento multiempresa. Validación OAuth de Google todavía pendiente.
