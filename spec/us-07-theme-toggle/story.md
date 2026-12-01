# US-07 — Modo claro y modo oscuro

## Historia de usuario

**Como** jugador  
**Quiero** que el juego use el modo claro u oscuro de mi sistema y poder cambiarlo cuando quiera  
**Para** jugar cómodamente según la iluminación de mi entorno y mi preferencia visual

## Criterios de aceptación

- El tema inicial se toma de la preferencia del sistema operativo (`prefers-color-scheme`).
- Existe un botón visible para alternar manualmente entre modo claro y oscuro.
- La elección manual se guarda y se mantiene al recargar o navegar entre pantallas.
- Mientras no haya una elección manual, la interfaz sigue los cambios del sistema en vivo.
- El tema se aplica al menú principal, la partida, la pantalla de resultados y el tutorial.
- Los colores de los estímulos siguen siendo distinguibles en ambos temas.
- El cambio de tema no interfiere con el gameplay.

## Notas

- El fondo claro se mantiene como referencia de diseño porque no interfiere con los colores de los estímulos.
- Si el navegador no expone `prefers-color-scheme`, se usa el modo claro.
