# Hoja de ruta

1. Diagnóstico, continuidad y fundamentos de API, web y móvil.
2. Supabase local, identidad, empresas, membresías y pruebas RLS.
3. Diseño base y primer recorrido persistente de clientes y obras.
4. Presupuesto manual, revisión, confirmación y PDF versionado. Este recorrido completa el MVP web.
5. Catálogo y motor experto para block, barda de piedra y azulejo.
6. Android autenticado sobre los mismos contratos.
7. APU, operación comercial, colaboración, offline, administración SaaS y preparación de despliegue.

## Secuencia de acceso y crecimiento SaaS

1. Cuenta sin pago → comprobar membresía en servidor → crear espacio con Owner cuando no hay membresía.
2. Uso independiente: permitir obra sin contacto cliente antes de lanzar presupuestos personales cloud (requiere migrar `projects.client_id`).
3. Empresa con trabajadores: invitación, aceptación, roles y revocación comprobados en API/RLS; las cuentas de trabajadores son miembros, no contactos.
4. Cotización cloud completa y PDF con snapshot inmutable antes de presentar un plan de pago por límites/funciones.
5. Checkout después de explicar precio, periodo, impuestos y límites; activar solo con webhook firmado e idempotente. No hay cobros reales en el estado actual.
6. Portal de cliente como función separada: solo cotizaciones compartidas y revocables, sin acceso a los demás datos del espacio.

Un cliente/contacto no necesita iniciar sesión para existir como destinatario. No pedir una decisión de plan durante el registro, y no tratar un error de red como si el usuario no perteneciera a una empresa.

Consulta api/docs/ESPECIFICACION_MAESTRA.md para alcance y criterios de cada fase.
