# Cambios

## En desarrollo

- Onboarding cloud simplificado a cuenta → espacio → panel, sin pedir pago; errores al validar membresías ahora permiten reintentar sin crear espacios duplicados.
- La API comunica rol por espacio (`owner`/`member`) y los paneles mantienen a miembros en consulta; se aclara que clientes son contactos, no cuentas del sistema.
- Documentado el modelo de acceso, la secuencia futura de planes y cobros, las limitaciones del esquema para proyectos personales y referencias de UX/estimación.
- Rediseño del espacio de trabajo web: navegación adaptable, jerarquía visual y controles de datos consistentes.
- Corregida la importación de estilos del panel; pestañas con búsqueda/conteos, estados offline claros y datos contextuales por fila.
- Inicio de sesión web preparado para OAuth con Google; requiere activar el proveedor y registrar credenciales en Supabase antes de habilitar el botón.
- Pantalla de acceso: corrección de contraste y lockups de logo, control para mostrar contraseña y composición más limpia y adaptable.
- Rediseño de marca ObraCost en SVG con una C modular y franjas de costo.
- Logo aplicado en el inicio de sesión, navegación, favicon y recursos de Android.
- Script reproducible para regenerar los íconos de la aplicación móvil.

## 0.2.0 — Piloto local

- Panel web con clientes, obras, presupuestos y tarifas.
- Catálogo de ocho familias de trabajo, cálculo de medidas y tarifas progresivas.
- Presupuesto persistente, ajustes y emisión de versiones PDF.
- Android con el mismo presupuesto, edición de cantidades y compartición nativa.

## 0.1.0 — En desarrollo

- Arranque de las aplicaciones web, Android y API.
- Vista previa de un presupuesto manual en web y cálculo de partida en Android.
- Migración inicial de organizaciones, membresías y RLS.
