# ASTRUM — Gamificación Literaria (Escuela Martín Güemes)

Paquete listo para subir a GitHub (`astrum-literatura`) y desplegar en Vercel conectado a Supabase.

## Estructura incluida
- `index.html` — Interfaz de ASTRUM (4 relojes en marco dorado, Reloj Violeta, estrella orbitando, temas por Casa/Dirección, doble modalidad de Acertijo Diario, rol Participante, botón `-5`).
- `src/styles/theme.css` — Variables de tema mágico y estilos base.
- `src/lib/supabaseClient.js` — Cliente de Supabase preconfigurado con tu URL de proyecto (`https://xribyrtxpqcuvohlvyfc.supabase.co`) y hueco para tu clave `anon public` (nunca `service_role`).
- `src/lib/imageCompressor.js` — Compresión y redimensionado automático vía `<canvas>` (WebP con respaldo JPEG) + cálculo de KB.
- `src/features/hall/README.md` — Guía del módulo El Gran Salón.
- `src/features/profile/README.md` — Guía del módulo Mi Perfil (varita, compañero, logros 10–50).
- `src/features/admin/README.md` — Guía del módulo Control Total (CRUD, Casa/Rol, `-5` con auditoría, cierres de ciclo).
- `supabase/schema_and_rls.sql` — Esquema de tablas y políticas RLS de referencia.

## Cómo subir a GitHub
1. Descomprimí `astrum-literatura-v1.zip` en una carpeta de tu computadora.
2. En tu repositorio `astrum-literatura` en GitHub, hacé clic en **Add file -> Upload files** y arrastrá el contenido de la carpeta `astrum-literatura` (respetando `src/` y `supabase/`).
3. Completá `SUPABASE_ANON_KEY` en `src/lib/supabaseClient.js` (o cargá las variables de entorno en Vercel). 
