# Especificaciones técnicas — US-07

## Estado: ✅ Implementada

## Análisis técnico

### Mecanismo de tema

- El tema se representa con el atributo `data-theme` (`light` / `dark`) y la clase `dark` en `<html>`.
- Tailwind se configura con `darkMode: 'class'` para que las utilidades `dark:*` respondan a la clase.
- El CSS propio del tutorial usa variables CSS definidas en `:root` y sobreescritas en `[data-theme='dark']`.
- Los anillos de resultados usan clases CSS (`ring-track`, `ring-global`, `ring-detection`) para adaptar sus trazos al tema.

### Resolución del tema

- `src/js/utils/theme.js`:
  - `isValidTheme(theme)` valida `light` / `dark`.
  - `resolveSystemTheme(prefersDark)` convierte el flag del sistema en `light` / `dark`.
  - `getSystemTheme()` lee `matchMedia('(prefers-color-scheme: dark)')`.
  - `applyTheme(theme)` actualiza clase, atributo y `color-scheme`.
  - `initTheme()` aplica el tema del sistema y escucha el evento `change` para actualizarlo en vivo.
- No se guarda ninguna preferencia en `localStorage`: el sistema es la única fuente de verdad.

### Evitar parpadeo (FOUC)

- `index.html` y `tutorial.html` incluyen un script inline en `<head>` que aplica el tema del sistema antes del primer pintado.
- El script usa la misma consulta `prefers-color-scheme` que el módulo.

## Casos extremos y edge cases

- Navegador sin `matchMedia`: se usa el modo claro.
- Navegador con `matchMedia` pero sin `addEventListener` (Safari antiguo): se usa `addListener`.
- Cambio de tema del sistema durante la partida: no altera timers, secuencia ni puntuación.
- Cambio de tema con la pantalla de resultados abierta: los anillos y la tarjeta se adaptan.
- Navegación entre juego y tutorial: ambos leen la misma preferencia del sistema.

## Preparación de tests

`tests/utils/theme.test.js`:

- Validación de temas.
- Conversión de la preferencia del sistema.
- Lectura de `matchMedia` y fallback a claro sin `matchMedia`.
- Aplicación de clase, atributo y `color-scheme`.
- Aplicación inicial según el sistema.
- Actualización en vivo cuando cambia la preferencia del sistema.

`tests/setup.js` proporciona un `localStorage` en memoria para el entorno jsdom.

## Dependencias

- US-01 a US-06 (pantallas existentes a las que se aplica el tema).
