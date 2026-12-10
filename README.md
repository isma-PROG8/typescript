# TypeScript - Fase 4 (Bootcamp Corner Estudios)

Laboratorios 1 y 2 de la Fase 4, centrados en TypeScript con configuración estricta (`strict: true`).

## Estructura

- `modulo-1/`: Laboratorio 1, lógica pura. Funciones de estadística tipadas (`calcularMedia`, `calcularMediana`, `filtrarAtipicos`) en `src/math-utils.ts`, con manejo del array vacío (`number | null`).
- `modulo-2/`: Laboratorio 2, modelado de datos. Interfaces de un sistema universitario, unión discriminada `EstadoMatricula`, función `generarReporte` con análisis exhaustivo (`never`) y cliente de datos genérico `obtenerRecurso<T>`. Documentación en `modulo-2/docs/`.

El Laboratorio 3 está en el repositorio `react`.

## Cómo ejecutarlo

Dentro de cada módulo:

    npm install
    npx tsx src/index.ts    # ejecuta el código TypeScript directamente
    npx tsc                 # comprueba los tipos y genera el JavaScript en dist/