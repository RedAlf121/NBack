# Especificaciones técnicas — US-04

## Estado: ✅ Completamente implementada (Fase 1 + Fase 2)

## Análisis técnico

### Arquitectura: página separada

El tutorial se implementa como una página standalone:
- `src/tutorial.html` — página completa del tutorial
- `src/js/tutorial-main.js` — entry point específico del tutorial
- `src/styles/tutorial.css` — estilos específicos del tutorial
- `src/js/ui/tutorial-sequence.js` — componente array + puntero
- `src/js/ui/tutorial-steps.js` — control de pasos

Rutas:
- `/` → `src/index.html` (juego principal)
- `/tutorial.html` → tutorial

### Visualización de la secuencia

En lugar de mostrar un estímulo a la vez, el tutorial muestra:

```
[■][■][■][■][■][■][■][■]
 0  1  2  3  4  5  6  7
        ↑
     puntero actual
```

- Array horizontal con todos los estímulos (8 estímulos)
- Puntero/indicador que se mueve de izquierda a derecha
- Los estímulos previos (N-2) se resaltan visualmente
- El jugador ve toda la secuencia, no solo el estímulo actual

### Estructura del tutorial (interactivo)

**Paso 1: "Memoriza la secuencia"**
- Mostrar array completo con 8 estímulos
- Texto: "Memoriza esta secuencia de colores"
- El puntero se mueve automáticamente cada 2s
- Botón "Siguiente" para avanzar

**Paso 2: "Compara con 2 posiciones atrás"**
- Mostrar array con el puntero en posición 2
- Resaltar visualmente: estímulo actual (posición 2) y estímulo N-2 (posición 0)
- Texto: "Compara el color actual con el de 2 posiciones atrás"
- Botón "Siguiente"

**Paso 3: "Presiona MATCH cuando el color sea igual"**
- Mostrar array con el puntero moviéndose
- El jugador debe presionar "Match" cuando corresponda
- Si acierta: feedback ✓ (1 acierto es suficiente para avanzar)
- Si falla: feedback ✗ y puede intentar de nuevo
- Después de acertar, avanzar automáticamente al paso 4

**Paso 4: "¡Listo!"**
- Texto: "¡Estás listo para jugar!"
- Botón grande "Jugar" que redirige a `/` (index.html)

### Salida del tutorial

- Enlace fijo `← Menú` en la esquina superior derecha, visible en todos los pasos.
- Redirige a `/` para volver al menú principal sin completar el tutorial.
- Se adapta al tema claro/oscuro del sistema.

### Componente `TutorialSequence`

```javascript
export class TutorialSequence {
  constructor(container, sequence, n)
  render()                          // Renderiza el array completo
  advance()                         // Avanza el puntero
  isMatch()                         // Verifica si hay match en posición actual
  moveTo(index)                     // Mueve el puntero a una posición específica
}
```

Responsabilidades:
- Crear elementos DOM para cada estímulo
- Resaltar estímulo actual (borde azul)
- Resaltar estímulo N-2 atrás (borde púrpura)
- Gestionar estado del puntero

### Componente `TutorialSteps`

```javascript
export class TutorialSteps {
  constructor()
  showStep(step)                    // Muestra un paso específico
  next()                            // Avanza al siguiente paso
  getCurrent()                      // Retorna el paso actual
}
```

Responsabilidades:
- Ocultar/mostrar pasos del tutorial
- Controlar el flujo entre pasos

### Secuencia de prueba

```javascript
const SEQUENCE = [
  '#0077BB', '#EE7733', '#0077BB', '#CCBB44',  // Match en índice 2 (AZUL = AZUL)
  '#228833', '#EE7733', '#228833', '#A0522D'   // Match en índice 6 (VERDE = VERDE)
]
```

Garantiza:
- 8 estímulos (decisión B)
- 2 matches reales (en posiciones 2 y 6)
- Fácil de verificar visualmente

### Tests necesarios

**Tests de lógica (`tests/tutorial/sequence.test.js`)**:
- `TutorialSequence` renderiza el array completo (8 celdas)
- `advance()` incrementa `currentIndex` correctamente
- `isMatch()` retorna `true` en posición 2 y 6
- `isMatch()` retorna `false` en otras posiciones
- `moveTo()` posiciona el puntero en el índice correcto

**Tests de UI (`tests/tutorial/steps.test.js`)**:
- `TutorialSteps.showStep()` oculta todos los pasos excepto el indicado
- `TutorialSteps.next()` avanza al siguiente paso
- Verificar que los elementos DOM se crean correctamente

### Flujo en `tutorial-main.js`

1. Crear instancia de `TutorialSequence` para el paso 1
2. Iniciar animación automática del puntero (cada 2s)
3. Al hacer clic en "Siguiente", detener animación y avanzar al paso 2
4. En paso 2, posicionar puntero en índice 2 (mostrar match)
5. Al hacer clic en "Siguiente", avanzar al paso 3
6. En paso 3, posicionar puntero en índice 2 y esperar interacción del jugador
7. Si el jugador presiona "Match" y es correcto, mostrar feedback ✓ y avanzar automáticamente
8. Si el jugador presiona "Match" y es incorrecto, mostrar feedback ✗ y permitir reintento
9. En paso 4, el botón "Jugar" redirige a `/`

### Implementación por fases

**Fase 1 (actual)**: Crear página del tutorial
- Página funcional y standalone
- Se puede probar manualmente en `/tutorial.html`
- No se integra aún con el flujo principal

**Fase 2 (siguiente iteración)**: Integración
- Detección de primera visita con `localStorage`
- Redirección automática al tutorial desde `main.js`
- Botón "Ver tutorial" en el menú principal
- Redirección desde tutorial a juego al finalizar

## Casos extremos y edge cases

1. **Puntero al final de la secuencia**: `advance()` no debe lanzar error si ya está en la última posición
2. **isMatch() en posiciones < N**: Debe retornar `false` (no hay comparación posible)
3. **Múltiples clics en "Match"**: Solo el primer clic correcto debe avanzar al siguiente paso
4. **Secuencia sin matches**: Si la secuencia no tiene matches, el paso 3 no debería completarse (pero en nuestro caso de prueba sí hay matches)

## Preparación de tests

### Tests de lógica

- `TutorialSequence` renderiza 8 celdas para una secuencia de 8
- `advance()` incrementa `currentIndex` de 0 a 7
- `advance()` no incrementa más allá de 7
- `isMatch()` retorna `true` en índice 2 (COLORS[0] === COLORS[0])
- `isMatch()` retorna `true` en índice 6 (COLORS[3] === COLORS[3])
- `isMatch()` retorna `false` en índice 0 (no hay comparación)
- `isMatch()` retorna `false` en índice 1 (no hay comparación)
- `moveTo(5)` posiciona el puntero en índice 5

### Tests de UI

- `TutorialSteps.showStep(2)` muestra solo el elemento con id `step-2`
- `TutorialSteps.next()` avanza de paso 1 a paso 2
- `TutorialSteps.next()` no avanza más allá del paso 4

### Verificación manual

- Abrir `http://localhost:5173/tutorial.html`
- Verificar que el paso 1 muestra el array y el puntero se mueve
- Verificar que el paso 2 resalta la comparación visual
- Verificar que el paso 3 requiere interacción del jugador
- Verificar que el paso 4 redirige a `/`

## Dependencias

- US-01, US-02, US-03 (necesita conocer el flujo completo del juego)
- No hay dependencias externas adicionales (CSS y JavaScript puros)
