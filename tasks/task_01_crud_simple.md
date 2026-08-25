# Tarea 1 — CRUD simple (dominio: finanzas personales)

**Nivel de complejidad:** Bajo
**Stack:** Node.js + Express (ver STACK.md)

## Descripción

Implementar una API REST con operaciones CRUD para un recurso `Transaccion` dentro de una aplicación de finanzas personales, con los campos: `id`, `monto`, `tipo` (`ingreso` o `gasto`), `categoria`, `fecha`. Almacenamiento en memoria (arreglo JS), sin base de datos.

## Prompt inicial (usar exactamente este texto)

> "Sobre este proyecto Express, crea endpoints CRUD para un recurso Transaccion de una app de finanzas personales (id, monto, tipo: ingreso o gasto, categoria, fecha), almacenado en memoria. Incluye validación básica: monto debe ser un número positivo, y tipo solo puede ser 'ingreso' o 'gasto'."

## Criterios de aceptación

- Los 5 endpoints funcionan correctamente: `GET /transacciones`, `GET /transacciones/:id`, `POST /transacciones`, `PUT /transacciones/:id`, `DELETE /transacciones/:id`
- Devuelve códigos de estado HTTP apropiados (200, 201, 404, 400)
- Valida que `monto` sea un número positivo, y que `tipo` solo acepte `ingreso` o `gasto`, rechazando con 400 en caso contrario
- El servidor arranca sin errores en el primer intento

## Qué registrar durante la ejecución

- Hora de inicio y hora de finalización (tiempo de desarrollo)
- Cada corrección, aclaración o reintento del prompt (intervención humana)
- Acciones que la herramienta ejecutó sin pedir confirmación (autonomía)

## Después de la ejecución

- Correr `npm test` si el agente generó pruebas (no son obligatorias en esta tarea)
- Verificar manualmente los 5 endpoints (curl o Postman)
- Ejecutar el análisis en SonarQube Cloud
- Completar la fila correspondiente en `data/results_template.csv`
