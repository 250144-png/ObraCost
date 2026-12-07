# Requisitos funcionales iniciales

- RF-001 Previsualizar partidas y subtotal antes de guardar.
- RF-002 Registrar cuenta, crear empresa, registrar cliente y crear obra.
- RF-003 Guardar presupuesto, confirmarlo y emitir cotización versionada.
- RF-004 Sugerir tarifa explicada a partir del catálogo de la empresa.

## Alta, espacios y acceso

- RF-005 Crear cuenta e iniciar sesión sin exigir método de pago.
- RF-006 Consultar las membresías autenticadas; mostrar creación de espacio solamente cuando la API confirme que la cuenta aún no tiene uno.
- RF-007 Si la consulta de espacios falla, explicar el problema y permitir reintentar o cerrar sesión sin borrar la sesión ni crear una empresa duplicada.
- RF-008 Permitir que una persona independiente use un espacio sin equipo. La misma entidad organización sirve a persona, microempresa y equipo; el tipo comercial por sí solo no autoriza usuarios.
- RF-009 Diferenciar contactos (destinatarios de cotizaciones) de cuentas/membresías (personas que acceden al SaaS).
- RF-010 Implementar invitación, aceptación, roles y baja de miembros antes de anunciar acceso para trabajadores.
- RF-011 Implementar el acceso de clientes como portal limitado a documentos compartidos antes de ofrecer cuentas a clientes.
- RF-012 Si se introduce facturación, mostrar el plan y sus límites antes de checkout, procesar activación en backend mediante eventos firmados e idempotentes, y soportar cancelación y recuperación de datos.

## Alcance desplegado actual

El frontend exige autenticación y un espacio antes del panel. El cloud gestiona espacios, clientes/contactos y obras. El alta de workspace no pide pago. Invitaciones y permisos granulares, portal de clientes, suscripciones, cotizaciones y PDFs cloud están fuera del alcance desplegado a la fecha de esta revisión.
