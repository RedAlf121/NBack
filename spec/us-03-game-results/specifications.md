# Especificaciones técnicas — US-03

## Estado: ✅ Implementada

## Análisis técnico

### 1. Lógica de fin de juego

**Dónde:** `GameEngine`

El `GameEngine` debe detectar cuándo termina el juego:

- Agregar método `isFinished()` que retorna `true` cuando `currentIndex >= sequence.length - 1`
- `main.js` debe usar este método en lugar de verificar manualmente

```javascript
isFinished() {
  return this.currentIndex >= this.sequence.length - 1
}
```

### 2. Cálculo de métricas

**Dónde:** `ResponseTracker`

Agregar método `getAccuracy()` que calcule ambas precisiones:

- **Precisión global:** `(hits + correctRejections) / total` — qué tan bien respondió en general
- **Precisión de detección:** `hits / (hits + misses)` — qué tan bien detectó los matches reales
- Casos extremos: si hay división por cero, retornar `0`

```javascript
getAccuracy() {
  const stats = this.getStats()
  const total = stats.hits + stats.misses + stats.falseAlarms + stats.correctRejections

  if (total === 0) {
    return { global: 0, detection: 0 }
  }

  const global = (stats.hits + stats.correctRejections) / total
  const detection =
    stats.hits + stats.misses === 0
      ? 0
      : stats.hits / (stats.hits + stats.misses)

  return { global, detection }
}
```

### 3. Pantalla de resultados (UI)

**Dónde:** Nuevo módulo `src/js/ui/results-screen.js`

Debe:

- Crear un overlay/pantalla que aparezca al finalizar
- Mostrar 4 métricas en formato claro:
  - **Aciertos:** número de hits
  - **Fallos:** número de misses
  - **Precisión global:** porcentaje (ej: "75%")
  - **Precisión de detección:** porcentaje (ej: "80%")
- Botón "Jugar de nuevo"
- Diseño responsive y consistente con el resto del juego

**Funciones:**

- `showResults(stats, accuracy)` — muestra la pantalla con los datos
- `hideResults()` — oculta la pantalla
- `onPlayAgain(callback)` — registra callback para el botón

### 4. Flujo de fin de juego

En `main.js`, cuando `engine.isFinished()`:

1. Detener todos los timers
2. Ocultar elementos del juego (botón match, feedback, barra de progreso)
3. Calcular métricas finales con `tracker.getStats()` y `tracker.getAccuracy()`
4. Mostrar pantalla de resultados
5. Registrar callback de "Jugar de nuevo" para reiniciar el juego

### 5. Reinicio del juego

El botón "Jugar de nuevo" debe:

1. Ocultar pantalla de resultados
2. Regenerar la secuencia con `generateSequence()`
3. Resetear `engine` y `tracker`
4. Mostrar el primer estímulo
5. Reiniciar timers

**Nota:** La lógica de reinicio debe ser una función `resetGame()` en `main.js` para mantener el código limpio. Todo el estado mutable (timers, `markedCurrent`, etc.) debe quedar en un estado limpio tras el reinicio.

## Casos extremos y edge cases

1. **Secuencia sin matches:** Si la secuencia generada no tiene matches, la precisión de detección debe ser `0` (evitar división por cero)
2. **Jugador no marca nada:** `hits = 0`, `misses` = número de matches reales. Precisión de detección = 0%
3. **Jugador marca todo:** Puede tener muchos `falseAlarms`, pero la precisión de detección puede ser alta o perfecta según los matches reales
4. **Juego muy corto:** Si la secuencia es corta (ej: 5 estímulos), las métricas siguen siendo válidas
5. **División por cero:** Manejar casos donde `hits + misses === 0` o `total === 0` retornando `0`
6. **Reinicio múltiple:** El jugador puede hacer clic en "Jugar de nuevo" múltiples veces sin problemas

## Preparación de tests

### Tests para `GameEngine`

- `isFinished()` retorna `false` cuando `currentIndex < sequence.length - 1`
- `isFinished()` retorna `true` cuando `currentIndex >= sequence.length - 1`

### Tests para `ResponseTracker.getAccuracy()`

- Calcula precisión global correctamente
- Calcula precisión de detección correctamente
- Retorna `0` para precisión de detección cuando `hits + misses === 0`
- Retorna `0` para precisión global cuando `total === 0`

### Tests para UI (opcional, verificación manual)

- Pantalla de resultados muestra hits, misses, precisión global y precisión de detección
- Botón "Jugar de nuevo" reinicia el juego
- Diseño responsive

## Dependencias

- ✅ US-02: Marcar coincidencia (completada)
