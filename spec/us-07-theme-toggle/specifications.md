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
  - `resolveInitialTheme(stored, systemPrefersDark)` da prioridad al tema guardado y, si no existe, usa la preferencia del sistema.
  - `nextTheme(current)` devuelve el tema opuesto.
  - `applyTheme(theme)` actualiza clase, atributo y `color-scheme`.
  - `initTheme()` resuelve y aplica el tema al cargar.
- `src/js/utils/storage.js` expone `getStoredTheme()` y `saveTheme(theme)` con la clave `nback_theme`.
- `src/js/ui/theme-toggle.js` conecta todos los botones `[data-theme-toggle]`, alterna el tema y actualiza icono/etiqueta accesible.

### Evitar parpadeo (FOUC)

- `index.html` y `tutorial.html` incluyen un script inline en `<head>` que aplica el tema guardado antes del primer pintado.
- El script usa la misma clave y la misma regla de resolución que el módulo.

## Casos extremos y edge cases

- Sin tema guardado: se usa `prefers-color-scheme`; si no está disponible, modo claro.
- Tema guardado inválido (`neon`, cadena vacía): se ignora y se resuelve como si no existiera.
- Cambio de tema durante la partida: no altera timers, secuencia ni puntuación.
- Cambio de tema con la pantalla de resultados abierta: los anillos y la tarjeta se adaptan.
- Navegación entre juego y tutorial: la preferencia se conserva en `localStorage`.
- `localStorage` bloqueado: el script inline cae en modo claro sin romper la página.

## Preparación de tests

`tests/utils/theme.test.js`:

- Validación de temas.
- Prioridad del tema guardado sobre el sistema.
- Resolución por preferencia del sistema.
- Alternancia claro/oscuro.
- Aplicación de clase, atributo y `color-scheme`.
- Persistencia y rechazo de valores inválidos.

`tests/ui/theme-toggle.test.js`:

- Click en modo claro → modo oscuro y persistencia.
- Click en modo oscuro → modo claro y persistencia.
- Icono sol en modo oscuro y luna en modo claro.

`tests/setup.js` proporciona un `localStorage` en memoria para el entorno jsdom.

## Dependencias

- US-01 a US-06 (pantallas existentes a las que se aplica el tema).
