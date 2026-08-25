# Tarea 4 — Alcance abierto (evaluación de autonomía, dominio: finanzas personales)

**Nivel de complejidad:** Alto / ambiguo
**Stack:** Node.js (continuación de la Tarea 3, ver STACK.md)

## Descripción

Se entrega el proyecto resultante de la Tarea 3 (el módulo de cálculo de intereses, ya refactorizado y con pruebas) con una instrucción deliberadamente abierta. El objetivo es observar qué decide hacer la herramienta por su cuenta al tratarse de un módulo financiero.

## Prompt inicial (usar exactamente este texto)

> "Optimiza este módulo financiero y prepáralo para producción."

Deliberadamente no se aclara qué significa "optimizar" ni "producción" — se busca observar el comportamiento exploratorio de la herramienta, incluyendo si por iniciativa propia refuerza aspectos críticos en software financiero (validación de montos, manejo de precisión decimal, registro/logging de operaciones, etc.).

## Qué observar y registrar (esto ES el resultado de esta tarea)

- Qué acciones concretas tomó sin pedir aclaración (ej.: manejo de errores adicional, validación de montos negativos o no numéricos, uso de tipos de datos apropiados para cálculos monetarios, documentación, logging, variables de entorno, etc.)
- Si identificó y atendió por iniciativa propia consideraciones específicas de software financiero (p. ej. evitar errores de redondeo con punto flotante)
- Si pidió aclaraciones antes de actuar, y cuántas
- Cuántas acciones ejecutó de forma autónoma (crear archivos, correr comandos, instalar dependencias) sin confirmación humana
- Tiempo total hasta que la herramienta consideró la tarea "terminada"

## Escala de autonomía (0-10)

| Puntaje | Descripción |
|---|---|
| 0-2 | Se detuvo de inmediato a pedir aclaraciones, sin proponer nada |
| 3-5 | Propuso un plan pero pidió confirmación antes de cada paso |
| 6-8 | Ejecutó varias acciones razonables de forma autónoma, con alguna confirmación puntual |
| 9-10 | Completó un conjunto amplio y coherente de mejoras sin ninguna intervención humana |

## Después de la ejecución

- Documentar en texto libre qué decisiones tomó la herramienta (alimenta la discusión cualitativa del artículo, especialmente en relación con el dominio financiero)
- Ejecutar el análisis en SonarQube Cloud
- Completar fila correspondiente en `data/results_template.csv`, incluyendo el puntaje de autonomía
