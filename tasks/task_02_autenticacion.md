# Tarea 2 — Autenticación con manejo de errores (dominio: finanzas personales)

**Nivel de complejidad:** Medio
**Stack:** Node.js + Express + jsonwebtoken + bcrypt (ver STACK.md)

## Descripción

Implementar autenticación con JWT para proteger el acceso a datos financieros sensibles: registro, login y una ruta protegida `/cuenta` que devuelve el resumen financiero del usuario. Manejo explícito de errores (credenciales inválidas, token expirado, usuario duplicado).

## Prompt inicial (usar exactamente este texto)

> "Sobre este proyecto Express, implementa autenticación con JWT para una app de finanzas personales: registro de usuario, login y una ruta protegida GET /cuenta que devuelve datos financieros de ejemplo. Usa bcrypt para las contraseñas, dado que se maneja información sensible. Maneja los errores de credenciales inválidas, usuario ya existente y token expirado o inválido con mensajes claros."

## Criterios de aceptación

- Registro (`POST /registro`) rechaza correos duplicados con un mensaje claro (400/409)
- Login (`POST /login`) devuelve un JWT válido y rechaza credenciales incorrectas (401)
- `GET /cuenta` rechaza solicitudes sin token o con token expirado/inválido (401)
- Las contraseñas se almacenan con hash de bcrypt, nunca en texto plano — relevante tratándose de una app que maneja datos financieros

## Qué registrar durante la ejecución

Igual que en la Tarea 1 (tiempo, intervenciones, autonomía), más:
- Si la herramienta usó bcrypt sin que se le indicara explícitamente el nombre de la librería
- Si manejó los tres casos de error sin intervención adicional
- Si consideró medidas de seguridad adicionales propias del manejo de datos financieros (p. ej. no exponer datos sensibles en mensajes de error) sin que se le pidiera

## Después de la ejecución

- Probar los 3 casos de error manualmente
- Ejecutar el análisis en SonarQube Cloud
- Completar fila correspondiente en `data/results_template.csv`
