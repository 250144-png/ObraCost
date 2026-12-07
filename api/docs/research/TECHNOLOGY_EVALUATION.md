# Evaluación tecnológica inicial

La web usa Vite 8 con React 19. Se verificó la compilación con Node 24.21.0. Expo SDK 58 y React Native 0.88.1 se seleccionaron de la plantilla oficial emparejada. TypeScript y la exportación del bundle Android son controles independientes de la ejecución en dispositivo.

Se verificó FastAPI en Python 3.12.16 mediante uv y la resolución bloqueada en uv.lock. Python se instaló dentro del proyecto para evitar depender de un alias del sistema operativo.

Se inicializó Supabase CLI 3.5.0. El arranque local requiere Docker o Podman. La migración inicial se probó en PostgreSQL embebido con una representación local de auth.uid(). Esta prueba no sustituye la integración con Supabase Auth.
