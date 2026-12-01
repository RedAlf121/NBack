# Especificaciones técnicas — US-07

## Estado: ✅ Implementada

## Análisis técnico

### Mecanismo de tema

- El tema se representa con el atributo `data-theme` (`light` / `dark`) y la clase `dark` en `<html>`.
- Tailwind se configura con `darkMode: 'class'` para que las utilidades `dark:*` respondan a la clase.
- El CSS propio del tutorial usa variables CSS definidas en `:root` y sobreescritas en `[data-theme='dark']`.
- Los anillos de resultados usan clases CSS (`ring-track`, `ring-global`, `ring-detection`) para adaptar sus trazos al tema.

### Resolución y persistencia

- `src/js/utils/theme.js`:
  - `isValidTheme(theme)` valida `light` / `dark`.
  - `resolveSystemTheme(prefersDark)` convierte el flag del sistema en `light` / `dark`.
  - `resolveInitialTheme(stored, systemPrefersDark)` da prioridad a la elección guardada y, si no existe, usa el sistema.
  - `nextTheme(current)` devuelve el tema opuesto.
  - `getCurrentTheme()` lee el tema aplicado al documento.
  - `applyTheme(theme)` actualiza clase, atributo y `color-scheme`.
  - `initTheme()` aplica el tema inicial y escucha cambios del sistema; los cambios solo se aplican mientras no haya una elección guardada.
- `src/js/utils/storage.js` expone `getStoredTheme()` y `saveTheme(theme)` con la clave `nback_theme`.
- `src/js/ui/theme-toggle.js` conecta todos los botones `[data-theme-toggle]`, alterna el tema, lo guarda y actualiza icono/etiqueta accesible.

### Evitar parpadeo (FOUC)

- `index.html` y `tutorial.html` incluyen un script inline en `<head>` que aplica el tema guardado o, si no existe, el del sistema antes del primer pintado.

## Casos extremos y edge cases

- Sin tema guardado: se usa `prefers-color-scheme`; si no está disponible, modo claro.
- Tema guardado inválido (`neon`, cadena vacía): se ignora y se usa el sistema.
- Cambio de tema del sistema sin elección manual: la interfaz se actualiza en vivo.
- Cambio de tema del sistema después de una elección manual: se ignora.
- Cambio de tema durante la partida: no altera timers, secuencia ni puntuación.
- Cambio de tema con la pantalla de resultados abierta: los anillos y la tarjeta se adaptan.
- Navegación entre juego y tutorial: la elección se conserva en `localStorage`.
- `localStorage` bloqueado: el script inline cae en modo claro sin romper la página.

## Preparación de tests

`tests/utils/theme.test.js`:

- Validación de temas y conversión de la preferencia del sistema.
- Prioridad de la elección guardada sobre el sistema.
- Resolución por preferencia del sistema.
- Alternancia claro/oscuro.
- Aplicación de clase, atributo y `color-scheme`.
- Aplicación inicial según sistema o elección guardada.
- Actualización en vivo mientras no hay elección manual.
- Persistencia y rechazo de valores inválidos.

`tests/ui/theme-toggle.test.js`:

- Click en modo claro → modo oscuro y persistencia.
- Click en modo oscuro → modo claro y persistencia.
- Icono sol en modo oscuro y luna en modo claro.

`tests/setup.js` proporciona un `localStorage` en memoria para el entorno jsdom.

## Dependencias

- US-01 a US-06 (pantallas existentes a las que se aplica el tema).
