# Revisión de producto y recorrido de usuario

Fecha de revisión: 2026-12-06. Las páginas y repositorios referenciados son fuentes de patrones, no dependencias incorporadas ni validación de que sus funciones se hayan probado en ObraCost.

## Decisiones recomendadas

1. Admitir al profesional independiente, la microempresa y el equipo como formas de usar el mismo producto. Empezar con un propietario por espacio y permitir que el plan gratuito cubra un uso personal limitado.
2. No pedir tarjeta antes de que la persona entienda el flujo. Alta y creación de espacio primero; planes y checkout solo cuando haya funciones cloud medibles, precio definido y política de cancelación.
3. Separar explícitamente tres cosas: cuenta que inicia sesión, miembro interno con permisos y cliente de una obra que solo recibe una cotización.
4. No lanzar un portal de clientes hasta que compartir documentos, revocar enlaces, aislar organizaciones y registrar accesos tengan implementación y pruebas.
5. Diseñar el estimador alrededor de una secuencia profesional: alcance y cantidades → conceptos/unidades → precio fuente y supuestos → revisión/desglose → propuesta emitida. Mantener origen de datos y fecha de los precios; no mostrar una sugerencia como precio garantizado.

## Lectura de productos y repositorios

- **Procore Estimating** conecta estimación con oferta, contrato y finanzas. Patrón aplicable: los datos de estimación deben continuar hacia los pasos posteriores para evitar recaptura. ObraCost no necesita reproducir de entrada el ERP completo.
- **CYPE Generador de precios** parametriza conceptos por ubicación y características. Patrón aplicable: las reglas deben explicar qué especificación cambió el resultado. Sus importes no se deben copiar ni representar como precio local universal.
- **OpenConstructionERP** cubre catálogo BOQ, mediciones y flujos BIM amplios. Es una referencia de alcance para una etapa posterior, no una plantilla visual ni un plan razonable para el primer onboarding de un contratista pequeño.
- **Kwantflow** mantiene el estimador/quote como flujo de trabajo y declara almacenamiento local-first sin cuenta/suscripción. Referencia para no forzar una narrativa de cobro cuando el producto todavía no ha entregado su valor de estimación.
- **Quotation Management System** ejemplifica el flujo pequeño de contacto → partidas → totales → impresión y persistencia del navegador. Referencia para cotizadores ligeros; ObraCost debe mantener autenticación y aislamiento porque su modelo cloud sí guarda datos de varias empresas.

Los proyectos listados tienen licencias y modelos diferentes. No se copia código, interfaces ni bases de datos. Antes de reutilizar código de terceros, revisar licencia, dependencias y atribuciones.

## Diagnóstico de paneles y actores

### Propietario / independiente

Debe poder crear un espacio con su propio nombre comercial, registrar una obra y elegir si el presupuesto es para un cliente. El esquema actual no permite la última opción: `projects.client_id` es obligatorio. Se requiere migración antes de prometer cotización personal cloud.

### Empresa y trabajadores

El modelo actual solo autoriza `owner` y `member`; las tablas de miembros existen, pero no hay invitaciones ni administración de personas en la interfaz. Próxima iteración: invite/accept, roles en backend y RLS (propietario, administrador, estimador, colaborador, lector); cambio o revocación debe invalidar acceso. No basta con ocultar botones.

### Cliente destinatario

`clients` son contactos vinculados a una organización, no credenciales. Deben aparecer como personas “para quienes cotizas”, sin iniciar sesión. Si se añade portal, mostrar únicamente los documentos compartidos con ese usuario y limitar lectura al propietario de la cotización.

## Diseño de registro y pagos

- **Ahora:** registro/login → comprobar acceso/membresías → crear espacio cuando no haya membresía → panel con instrucciones de siguiente tarea. Sin pago y sin selección ficticia de tamaño de empresa.
- **Plan futuro:** mostrar opción gratuita y opciones pagadas al llegar al límite o solicitar una función premium; comparar precio, periodo, impuestos y límites antes de checkout; activar con confirmación server-side.
- **Estados de error:** fallo de red o API debe mostrar la causa en texto y permitir reintento/salida. No interpretarlo como “cuenta sin empresa”, no crear organizaciones en automático y no exponer si un correo existe.
- **Accesibilidad:** asociar etiquetas con campos, mover foco a la primera falla validada, dar mensajes de error accionables y no comunicar estado solo por color (WCAG 2.2).

## Estado verificable de ObraCost

- Web/API publicadas en Cloudflare; API usa Supabase Auth/JWT y las operaciones disponibles tienen políticas de organización.
- El onboarding requiere un espacio; la empresa UrbanoTech ya existe para la cuenta propietaria indicada en el estado del proyecto.
- La pantalla de registro no pide pago. Aún no hay cobros, planes activos ni invitación de equipo implementada.
- La web de producción expone espacios, contactos y obras. Presupuestos, reglas/tarifas y PDF siguen locales y están ocultos en el build de producción.
- Aún hace falta una prueba desde navegador con una segunda cuenta sin membresías y otra con membresía, además de aislamiento RLS/CRUD con dos usuarios. No se reporta la publicación como SaaS completo de cotizaciones.

## Fuentes

Véase [REFERENCES.md](REFERENCES.md), incluyendo páginas oficiales y repositorios consultados.
