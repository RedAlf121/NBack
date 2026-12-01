# US-07 — Modo claro y modo oscuro

## Historia de usuario

**Como** jugador  
**Quiero** que el juego use automáticamente el modo claro u oscuro de mi sistema  
**Para** jugar cómodamente sin tener que configurar nada manualmente

## Criterios de aceptación

- El tema se toma de la preferencia del sistema operativo (`prefers-color-scheme`).
- El tema se aplica al menú principal, la partida, la pantalla de resultados y el tutorial.
- Si el sistema cambia de claro a oscuro mientras la página está abierta, la interfaz se actualiza.
- No se requiere ningún control manual ni preferencia guardada.
- Los colores de los estímulos siguen siendo distinguibles en ambos temas.
- El cambio de tema no interfiere con el gameplay.

## Notas

- El fondo claro se mantiene como referencia de diseño porque no interfiere con los colores de los estímulos.
- Si el navegador no expone `prefers-color-scheme`, se usa el modo claro.
