# Reglas iniciales

- RN-001 Las cantidades son positivas y el precio manual puede ser cero.
- RN-002 Se redondea cada importe a centavos y después se suman los importes presentados.
- RN-003 Una obra únicamente puede enlazarse a un cliente de su organización.
- RN-004 Las cotizaciones emitidas serán inmutables. Pendiente de implementación.

## Acceso y modelo comercial (2026-12-06)

- RN-005 El alta de una cuenta no debe solicitar tarjeta ni cobrar. Primero se autentica al usuario; después, si no tiene membresía, se solicita crear un espacio.
- RN-006 Un espacio puede representar el trabajo de una persona independiente, un negocio pequeño o una empresa. La intención del usuario no concede permisos ni cambia límites mientras no se persista y autorice en el servidor.
- RN-007 Quien crea el espacio es su propietario. Solo miembros autorizados pueden consultar los registros de ese espacio; el cliente web no es autoridad de autorización.
- RN-007a El panel debe presentar controles según el rol devuelto por API. Hoy `owner` crea y consulta, `member` consulta; RLS debe seguir aplicando permisos en servidor aunque se manipule el frontend.
- RN-008 Un cliente/contacto de cotización no es una cuenta de usuario. Dar acceso al cliente requiere un portal aparte y permisos limitados a cotizaciones compartidas expresamente.
- RN-009 No activar planes ni presentar pagos como funcionales hasta que exista proveedor de facturación y validación de webhook, idempotencia y estado en servidor.
- RN-010 Un error al consultar membresías no equivale a “sin empresa”; la interfaz debe ofrecer reintentar y salir, y solo mostrar el onboarding tras una respuesta válida con lista vacía.
- RN-011 Las cuotas o el impago no deben impedir exportar o recuperar datos propios; las restricciones comerciales deben comprobarse en el servidor.

Decisión pendiente de esquema: el proyecto actualmente exige un cliente asociado (`projects.client_id NOT NULL`). Para admitir proyectos personales sin crear un contacto artificial, evaluar permitir proyecto sin cliente con migración y controles de privacidad antes de publicarlo.
