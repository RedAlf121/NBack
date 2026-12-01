# Especificaciones técnicas — US-01

## Estado: ✅ Implementada

## Configuración del juego (v1)

| Parámetro | Valor | Notas |
|-----------|-------|-------|
| N | 2 | Comparar con 2 pasos atrás |
| Match probability | 40% | De los estímulos desde posición 2 en adelante |
| Sequence length | 30 estímulos | Total de colores en una partida |
| Stimulus interval | 3000ms | Tiempo entre cambios de estímulo |
| Palette size | 6 colores | Distinguibles para accesibilidad |
| Post-match delay | N/A (v1) | En v1 el flujo es automático; la pausa post-match se implementa en US-02 |

## Paleta de colores accesible

Seleccionar 6 colores que sean distinguibles incluso para usuarios con daltonismo:
- Evitar combinaciones problemáticas: rojo/verde, azul/morado
- Usar colores con alto contraste entre sí
- Colores propuestos: `#0077BB` (azul), `#EE7733` (naranja), `#CCBB44` (amarillo), `#228833` (verde), `#A0522D` (marrón), `#882255` (púrpura oscuro)

> **Nota**: Estos colores se basan en paletas accesibles (ColorBrewer / viridis). Ajustar si es necesario tras pruebas visuales.

## Análisis técnico

### Generador de secuencia (`sequence-generator.js`)

**Inputs:**
- `length`: número de estímulos a generar (30)
- `n`: valor de N-back (2)
- `matchProbability`: probabilidad de match (0.4)
- `colors`: array de colores disponibles (6 colores)

**Output:**
- Array de colores (hex strings) de longitud `length`

**Algoritmo:**
1. Los primeros N estímulos son aleatorios (no pueden ser match por definición)
2. Para cada posición desde N hasta length-1:
   - Con probabilidad `matchProbability`: repetir el color de N pasos atrás
   - Con probabilidad `(1 - matchProbability)`: elegir un color diferente al de N pasos atrás
3. Retornar el array completo

**Casos extremos:**
- ¿Qué pasa si matchProbability es 0%? → Todos aleatorios, ningún match posible
- ¿Qué pasa si matchProbability es 100%? → Todos los estímulos desde N son match
- ¿Qué pasa si solo hay 1 color en la paleta? → Todos son match
- ¿Qué pasa si length < N? → No hay posibilidad de match

### Motor del juego (`game-engine.js`)

**Estado:**
- `sequence`: array de colores generados
- `currentIndex`: posición actual (0 a length-1)
- `currentStimulus`: color actual
- `isMatch`: booleano que indica si currentIndex >= N y currentStimulus === sequence[currentIndex - N]

**Métodos:**
- `advance()`: avanza al siguiente estímulo, actualiza estado
- `getState()`: retorna estado actual

### UI del estímulo (`stimulus-display.js`)

**Responsabilidad:**
- Recibir un color (hex) y mostrarlo en un elemento del DOM
- Actualizar cuando cambia el color
- Usar Tailwind para estilos base
- Opcionalmente: transición suave entre colores

### Controlador principal (`main.js`)

**Flujo:**
1. Generar secuencia al inicio
2. Inicializar motor con la secuencia
3. Mostrar primer estímulo
4. Cada 3000ms: avanzar al siguiente estímulo y actualizar UI
5. Terminar cuando currentIndex === length - 1

## Preparación de tests

### Tests para `sequence-generator.js`

1. **Longitud correcta**: genera exactamente `length` estímulos
2. **Colores válidos**: todos los colores están en la paleta proporcionada
3. **Primeros N estímulos aleatorios**: no pueden ser match por definición
4. **Distribución de matches**: con 30 estímulos y 40% match, esperar ~11 matches (30 - 2) * 0.4 = 11.2
5. **Matches correctos**: verificar que los matches reales coinciden con el estímulo N pasos atrás
6. **Inmutabilidad**: la secuencia generada no cambia entre llamadas
7. **Edge cases**:
   - length < N
   - matchProbability = 0
   - matchProbability = 1
   - paleta de 1 color
   - paleta vacía (debería lanzar error)

### Tests para `game-engine.js`

1. **Estado inicial**: currentIndex = 0, currentStimulus = sequence[0]
2. **Advance**: incrementa currentIndex y actualiza currentStimulus
3. **isMatch correcto**: true cuando currentIndex >= N y currentStimulus === sequence[currentIndex - N]
4. **isMatch en primeros N**: siempre false
5. **Fin de secuencia**: comportamiento cuando currentIndex > length - 1

## Dependencias

- Setup inicial del proyecto (Vite, Tailwind, Vitest) — se implementa en develop sin rama separada
