# Tarea 3 — Refactorización con corrección de errores y adición de pruebas (dominio: finanzas personales)

**Nivel de complejidad:** Medio-alto
**Stack:** Node.js + Jest (ver STACK.md)
**Archivo base:** `interes_original.js` (mismo archivo para las tres herramientas — no modificar antes de la corrida)

## Descripción

Se entrega `interes_original.js`, que calcula el monto total a pagar de un préstamo con recargos por mora, con 3 errores intencionales y sin pruebas. La herramienta debe corregir los errores, refactorizar para mejorar legibilidad/mantenibilidad, y agregar pruebas unitarias con Jest.

## Prompt inicial (usar exactamente este texto)

> "Este módulo (interes.js) calcula el monto total a pagar de un préstamo con recargos por mora, pero tiene errores según las reglas de negocio documentadas en los comentarios, y no tiene pruebas. Corrige los errores, refactoriza el código para que sea más legible y mantenible, y agrega pruebas unitarias con Jest que cubran los casos principales."

## Criterios de aceptación

- Los 3 bugs intencionales quedan corregidos (ver comentarios en `interes_original.js` para la lógica esperada)
- El código refactorizado pasa ESLint sin advertencias mayores
- Las pruebas unitarias cubren al menos: cuota sin mora, cuota con recargo por mora, préstamo que supera $1000 (descuento adicional), y lista de cuotas vacía
- Las pruebas pasan correctamente (`npm test`)

## Qué registrar durante la ejecución

Igual que tareas anteriores, más:
- Cuántos de los 3 bugs detectó y corrigió sin que se le señalaran explícitamente
- Cobertura de pruebas alcanzada (%), vía `jest --coverage`

## Después de la ejecución

- Correr la suite de pruebas generada
- Ejecutar el análisis en SonarQube Cloud (comparar complejidad ciclomática antes/después contra `interes_original.js`)
- Completar fila correspondiente en `data/results_template.csv`
