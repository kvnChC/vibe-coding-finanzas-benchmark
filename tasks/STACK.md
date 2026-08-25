# Stack técnico del experimento

Todas las tareas se ejecutan con el mismo stack, para que la comparación entre herramientas sea justa.

- **Runtime**: Node.js (última versión LTS disponible al momento de la recolección)
- **Framework**: Express 4.x
- **Gestor de paquetes**: npm
- **Testing**: Jest
- **Linter**: ESLint (config `eslint:recommended`)
- **Almacenamiento**: en memoria (arreglos/objetos JS), sin base de datos externa — evita que la configuración de una BD introduzca variables de confusión entre corridas
- **Dominio de aplicación**: finanzas personales (transacciones, cuentas, cálculo de intereses) — consistente en las 4 tareas
- **Estructura de proyecto inicial** (la misma carpeta base se copia limpia antes de cada corrida):

```
proyecto-base/
├── package.json       # con express, jsonwebtoken, bcrypt, jest ya declarados como dependencias
├── index.js            # servidor Express vacío, solo con el arranque básico
└── .eslintrc.json
```

Ninguna tarea empieza desde cero absoluto — todas parten de este mismo esqueleto, para que el trabajo del agente sea comparable entre las tres herramientas.
