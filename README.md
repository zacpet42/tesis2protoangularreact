# React-Angular

Prototipo hospitalario híbrido para la tesis. React administra el acceso, los
pacientes, los registros, el asistente y los indicadores. Angular administra
el catálogo y control de citas del ejercicio `Semana5_Carrito`.

## Estructura

- `react-app`: aplicación principal y autenticación de demostración.
- `angular-app`: módulo de citas integrado en React.
- `scripts/start.js`: inicia ambas aplicaciones con un solo comando.

## Instalación y ejecución

```bash
npm run install:all
npm start
```

React abre en `http://localhost:3000` y carga Angular en el módulo 4 desde
`http://localhost:4200`.

## Compilación

```bash
npm run build
```

El acceso actual es demostrativo y los datos se almacenan únicamente en el
navegador. Antes de usar el sistema con datos reales se requiere un backend,
autenticación segura, base de datos y controles de privacidad.
