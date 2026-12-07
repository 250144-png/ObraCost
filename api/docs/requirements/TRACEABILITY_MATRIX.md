# Trazabilidad de la primera entrega

| Requisito | Implementación | Prueba |
|---|---|---|
| RN-001 Importe por partida exacto | app/calculations.py | tests/test_api.py |
| RN-002 Subtotal suma importes redondeados | app/calculations.py | tests/test_api.py |
| RF-001 Previsualización sin persistencia | app/main.py, web y movil | Contrato HTTP y revisión de clientes |
| RF-002 Espacios, clientes y obras | app/workspaces.py, web/src/Workspace.tsx | Contrato HTTP verificado con transporte controlado; Supabase real pendiente |
| SEC-001 Aislamiento multiempresa | supabase/migrations/ | supabase/tests/; verificado en PostgreSQL embebido con auth.uid() local |
