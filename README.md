# Banco de tareas y dataset — Comparación de herramientas de vibe coding en el dominio financiero

Banco de tareas de programación de complejidad creciente, ambientadas en el desarrollo de una aplicación de **finanzas personales**, junto con el dataset de resultados y el protocolo de recolección de datos utilizados en el estudio comparativo de **Claude Code**, **Codex CLI** y **Cursor** en términos de productividad, calidad de código y autonomía.

Este repositorio acompaña el artículo:

> [Autor], "Análisis comparativo de herramientas de vibe coding basadas en IA agente (Claude Code, Codex CLI y Cursor) en el desarrollo de software financiero: productividad, calidad de código y autonomía", *Revista Científica y Tecnológica UPSE*, 2026. (DOI pendiente de asignación tras publicación)

## Por qué existe este repositorio

La investigación sobre herramientas de codificación asistida por agentes de IA es todavía escasa, y prácticamente no existen bancos de tareas abiertos en español pensados específicamente para evaluar **agentic coding** en un dominio de aplicación concreto. Este repositorio ambienta sus tareas en software financiero (transacciones, seguridad de datos sensibles, cálculo preciso de intereses) — un dominio donde la precisión, la seguridad y el manejo correcto de reglas de negocio son especialmente críticos — y busca cubrir ese vacío facilitando que otros investigadores repliquen, extiendan o comparen contra este estudio.

## Estructura

```
├── tasks/              # Especificación de las 4 tareas del banco
│   ├── STACK.md
│   ├── task_01_crud_simple.md
│   ├── task_02_autenticacion.md
│   ├── task_03_refactorizacion.md
│   ├── task_04_alcance_abierto.md
│   └── interes_original.js     # archivo base con bugs para la Tarea 3
├── data/
│   └── results_template.csv   # Esquema del dataset de resultados
├── PROTOCOLO.md         # Cómo se ejecuta cada tarea y qué se mide
└── LICENSE
```

## Cómo usar este banco de tareas

1. Selecciona una tarea de `tasks/`.
2. Ejecútala con la herramienta de IA agente que quieras evaluar, siguiendo el protocolo descrito en `PROTOCOLO.md`.
3. Registra los resultados en el esquema de `data/results_template.csv`.
4. Repite un mínimo de 3–5 veces por combinación tarea-herramienta (los LLM no son determinísticos).

## Métricas registradas

| Métrica | Descripción | Instrumento |
|---|---|---|
| Tiempo de desarrollo | Minutos desde el prompt inicial hasta tarea funcional | Cronómetro / logs |
| Intervenciones humanas | N.° de correcciones, aclaraciones o reintentos | Bitácora manual |
| Complejidad ciclomática | Complejidad del código generado | SonarQube Cloud |
| Cobertura de pruebas | % de código cubierto por tests | Jest coverage |
| Autonomía | Acciones ejecutadas sin confirmación humana (escala 0–10) | Observación directa |

## Dataset

`data/results_template.csv` contiene el esquema vacío. El dataset completo con los resultados del estudio se publica junto con el artículo una vez finalizada la recolección de datos.

## Licencia

- Documentación y banco de tareas: [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)
- Cualquier código de apoyo incluido en este repositorio: licencia MIT

## Cómo citar

Si usas este banco de tareas o dataset, por favor cita el artículo original (ver referencia arriba). Se agradece además un enlace a este repositorio.

## Contacto

Kevin Andrés Chumbay Córdova — Universidad Católica de Cuenca (UCACUE) — Ingeniería en Tecnologías de la Información
