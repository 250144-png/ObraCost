# ADR-001 — Fundamentos

Estado: aceptado para la primera entrega. Fecha: 2026-12-06.

El repositorio empezó sin commits ni archivos de aplicación. Se adopta un monorepositorio con web, movil y api, y un monolito modular en FastAPI. Se evaluó iniciar desde la plantilla full-stack de FastAPI. Se eligieron scaffolds individuales porque Supabase será la identidad y persistencia común, y porque Expo requiere su propio conjunto compatible de dependencias.

El servidor usa Decimal y redondeo explícito por partida. Los clientes envían cantidades y precios decimales como texto. Para los datos privados, las políticas RLS y la membresía comprobada en el servidor serán condiciones de aceptación. El almacenamiento remoto se preparará cuando exista un entorno autorizado.

Riesgo: los fundamentos de cálculo no demuestran aislamiento ni persistencia. Ambos requieren pruebas con un entorno Supabase.
