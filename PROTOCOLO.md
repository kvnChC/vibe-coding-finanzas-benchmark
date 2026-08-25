# Protocolo de ejecución y recolección de datos

## 1. Preparación

- Usa la misma máquina/entorno para todas las ejecuciones de una misma tarea (evita variables de confusión por hardware).
- Ten instalados y configurados: Claude Code, Codex CLI, Cursor CLI, cuenta de SonarQube Cloud vinculada al repositorio, y Jest.
- El dominio de aplicación (finanzas personales) y el stack (Node.js + Express) son fijos para las cuatro tareas — no cambiar entre corridas.

## 2. Ejecución de cada corrida

1. Abre un cronómetro antes de enviar el prompt inicial.
2. Copia el prompt exactamente como está en la especificación de la tarea (`tasks/`).
3. Registra cada intervención humana en una bitácora simple: hora, qué se corrigió o aclaró.
4. Detén el cronómetro cuando el código cumple los criterios de aceptación.
5. No corrijas manualmente el código generado antes de medir — la evaluación de calidad se hace sobre el resultado tal como lo entregó la herramienta.

## 3. Repeticiones

- Mínimo 3, idealmente 5 repeticiones por combinación tarea × herramienta.
- Reinicia el contexto/conversación entre repeticiones (sin memoria de intentos anteriores).

## 4. Medición de calidad de código

- Ejecuta el análisis vía SonarQube Cloud sobre el código final de cada corrida.
- Extrae: complejidad ciclomática promedio, cobertura de pruebas (si aplica), y cualquier code smell relevante para las notas.

## 5. Registro en el dataset

Completa una fila en `data/results_template.csv` por cada repetición, con las columnas:

- `run_id`: identificador único (ej. `CC-T01-R01` = Claude Code, Tarea 1, Repetición 1)
- `tool`: `claude_code` / `codex_cli` / `cursor`
- `task_id`: `task_01` … `task_04`
- `task_level`: `bajo` / `medio` / `medio_alto` / `alto`
- `repetition`: 1, 2, 3...
- `time_minutes`: tiempo total de desarrollo
- `human_interventions`: número de correcciones/aclaraciones
- `cyclomatic_complexity`: valor promedio reportado por SonarQube Cloud
- `test_coverage_pct`: % de cobertura (dejar vacío si la tarea no lo mide)
- `autonomy_score`: 0-10 (se registra de forma central en la Tarea 4, pero puede anotarse en todas)
- `notes`: observaciones cualitativas libres, incluyendo si la herramienta atendió consideraciones propias del dominio financiero sin que se le pidiera explícitamente

## 6. Análisis posterior

Una vez recolectados los datos, se importan a Python (pandas) para calcular estadísticos descriptivos y correr ANOVA de dos factores (herramienta × nivel de complejidad) + prueba post-hoc de Tukey por cada variable dependiente, como se describe en la sección de Metodología del artículo.
