# Especificaciones técnicas — US-02

## Estado: ✅ Implementada

## Configuración (v1)

| Parámetro | Valor | Notas |
|-----------|-------|-------|
| Input method | Tecla + Botón | Ambos para accesibilidad |
| Post-response pause | 1500ms | Pausa antes del siguiente estímulo |
| Feedback visual | Texto "✓ Correct" / "✗ Fail" | Sin fondo ni sombra: no parece un botón |
| Score display | Temporal | Se mostrará durante el juego, se quitará en US-03 |

## Análisis técnico

### Clasificación de respuestas

Para cada posición desde N en adelante, hay 4 escenarios:

| Escenario | ¿Hay match real? | ¿Jugador marcó? | Clasificación |
|-----------|------------------|-----------------|---------------|
| 1 | Sí | Sí | **Hit** (acierto) |
| 2 | Sí | No | **Miss** (fallo) |
| 3 | No | Sí | **False Alarm** (falsa alarma) |
| 4 | No | No | **Correct Rejection** (rechazo correcto) |

**Reglas especiales:**
- Las primeras N posiciones (0 y 1) no pueden tener match real
- Marcar en las primeras N posiciones cuenta como **False Alarm**
- Al avanzar al siguiente estímulo, si el anterior era un match real y el jugador NO marcó, se registra como **Miss**

### Response Tracker (`response-tracker.js`)

**Responsabilidad:**
- Registrar cada respuesta del jugador (índice y si había match real)
- Clasificar automáticamente: hit, miss, false alarm
- Exponer contadores: hits, misses, falseAlarms, correctRejections

**Métodos:**
- `recordResponse(currentIndex, isMatch)` → registra respuesta cuando el jugador marca
- `advanceWithoutResponse(previousIndex, wasMatch)` → registra miss cuando se avanza sin marcar un match real
- `getStats()` → retorna { hits, misses, falseAlarms, correctRejections }

**Flujo de clasificación:**
1. Cuando el jugador marca en índice X:
   - Verificar si isMatch(currentIndex) es true
   - Si true → hit
   - Si false → false alarm
2. Cuando el motor avanza del índice X al X+1:
   - Verificar si el jugador marcó en X
   - Si NO marcó y isMatch(X) era true → miss
   - Si NO marcó y isMatch(X) era false → correct rejection (no se cuenta explícitamente)

### Timing y pausa post-respuesta

**Flujo actualizado:**
1. Estímulo se muestra
2. Timer de 3000ms inicia
3. Si el jugador marca antes de que expire el timer:
   - Registrar respuesta
   - Pausar timer
   - Esperar 1500ms
   - Avanzar al siguiente estímulo
   - Resetear timer a 3000ms
4. Si el timer expira sin respuesta:
   - Registrar miss si era match real
   - Avanzar al siguiente estímulo
   - Resetear timer a 3000ms

**Implementación:**
- Usar `setTimeout` en lugar de `setInterval` para poder cancelar el timer
- Función `advanceToNext()` que:
  - Registra miss si corresponde
  - Avanza el motor
  - Actualiza UI
  - Programa el siguiente avance en 3000ms

### UI Components

**Match Button (`match-button.js`):**
- Botón visible con texto "Match (Espacio)"
- Atajo de teclado: barra espaciadora
- Al presionar: se oculta (junto con la barra de progreso) y deja su lugar al badge de feedback
- Vuelve a mostrarse cuando aparece el siguiente estímulo
- Callback: `onMatchPress()` que se integra con response-tracker

**Feedback Badge (`feedback-badge.js`):**
- Ocupa exactamente el lugar del botón (misma caja, sin salto de layout)
- Texto plano, sin fondo ni sombra, para que no se confunda con un botón
- Verde "✓ Correct" si fue **hit**; rojo "✗ Fail" si fue **false alarm**
- Visible solo durante la pausa post-respuesta (1500ms); se oculta al aparecer el siguiente estímulo
- No se muestra feedback en los **misses** (no hay pulsación que evaluar)

**Progress Bar (`main.js`):**
- Se muestra llena al aparecer el estímulo y se **vacía** durante los 3000ms del intervalo
- Anclada a la izquierda: la barra se retrae de derecha a izquierda
- Se oculta al presionar Match, de modo que la pausa de 1500ms nunca la mueve
- Se vuelve a mostrar (llena) al aparecer el siguiente estímulo

**Score Display (`score-display.js`):**
- Dos contadores visibles durante el juego: "Matches: X" y "Fallos: Y"
- Se actualizan en tiempo real después de cada clasificación
- **Temporal**: se quitará en US-03 (reemplazado por pantalla de resultados final)
- Contadores: hits (matches correctos), misses + falseAlarms (todos los fallos)

### Integración en main.js

**Flujo completo:**
```
1. Generar secuencia
2. Inicializar GameEngine
3. Inicializar ResponseTracker
4. Mostrar primer estímulo
5. Programar advanceToNext() en 3000ms
6. En advanceToNext():
   a. Si el estímulo anterior era match y no se marcó → tracker.advanceWithoutResponse()
   b. engine.advance()
   c. Actualizar UI (estímulo, contadores)
   d. Si currentIndex < length - 1 → programar advanceToNext() en 3000ms
   e. Si currentIndex == length - 1 → finalizar juego
7. En onMatchPress():
   a. Cancelar timer actual
   b. Obtener isMatch del motor
   c. tracker.recordResponse(currentIndex, isMatch)
   d. Actualizar contadores en UI
   e. Ocultar barra de progreso y botón
   f. Mostrar badge de feedback (Correct / Fail)
   g. Esperar 1500ms
   h. advanceToNext()
```

## Preparación de tests

### Tests para `response-tracker.js`

1. **Inicialización**: contadores en 0
2. **Hit**: marcar cuando hay match real incrementa hits
3. **False alarm**: marcar cuando NO hay match incrementa falseAlarms
4. **Miss**: advanceWithoutResponse cuando había match incrementa misses
5. **Correct rejection**: advanceWithoutResponse cuando NO había match no incrementa nada
6. **Primeras N posiciones**: marcar en índice 0 o 1 cuenta como false alarm
7. **Estadísticas completas**: getStats() retorna todos los contadores

### Tests para integración (opcional, puede ser parte de unit tests)

1. **Input del jugador**: al presionar botón/tecla se llama a response-tracker
2. **Pausa post-respuesta**: después de marcar, el siguiente estímulo aparece después de 1500ms (no 3000ms)
3. **Timer se cancela**: al marcar, el timer del estímulo se cancela y se resetea
4. **Contadores se actualizan**: hits y misses se muestran en tiempo real

## Dependencias

- US-01: Visualización de la secuencia (completada)
- GameEngine expone método `isMatch()` o `getState().isMatch`
- StimulusDisplay expone método `update(color)` (ya lo hace con `showStimulus`)
