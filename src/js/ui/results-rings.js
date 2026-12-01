/**
 * Progress ring module.
 * Draws a single-value ring with d3 (SVG), animated from zero.
 */

import { arc, easeCubicOut, interpolate, select } from 'd3'

const SIZE = 112
const STROKE_WIDTH = 10
const RADIUS = (SIZE - STROKE_WIDTH) / 2
const CENTER = SIZE / 2
const TRACK_COLOR = '#E5E7EB'
const ANIMATION_MS = 700

/**
 * Renders a progress ring inside the given container.
 * Replaces any previously rendered ring.
 * @param {HTMLElement} container
 * @param {number} fraction - Progress between 0 and 1
 * @param {string} color - Ring stroke colour (CSS can override it)
 * @param {string} [colorClass] - Extra class used to theme the ring
 */
export function renderProgressRing(container, fraction, color, colorClass = '') {
  if (!container) return

  const value = Math.min(Math.max(fraction, 0), 1)
  const endAngle = value * 2 * Math.PI
  const arcGenerator = arc().innerRadius(RADIUS).outerRadius(RADIUS).startAngle(0)

  select(container).selectAll('svg').remove()

  const svg = select(container)
    .append('svg')
    .attr('width', SIZE)
    .attr('height', SIZE)
    .attr('viewBox', `0 0 ${SIZE} ${SIZE}`)
    .attr('aria-hidden', 'true')

  svg
    .append('circle')
    .attr('class', 'ring-track')
    .attr('cx', CENTER)
    .attr('cy', CENTER)
    .attr('r', RADIUS)
    .attr('fill', 'none')
    .attr('stroke', TRACK_COLOR)
    .attr('stroke-width', STROKE_WIDTH)

  if (value === 0) return

  const path = svg
    .append('path')
    .attr('class', `ring-value ${colorClass}`.trim())
    .attr('transform', `translate(${CENTER},${CENTER})`)
    .attr('fill', 'none')
    .attr('stroke', color)
    .attr('stroke-width', STROKE_WIDTH)
    .attr('stroke-linecap', 'round')
    .attr('d', arcGenerator({ endAngle }))

  if (prefersReducedMotion()) return

  path
    .attr('d', arcGenerator({ endAngle: 0 }))
    .transition()
    .duration(ANIMATION_MS)
    .ease(easeCubicOut)
    .attrTween('d', () => {
      const angle = interpolate(0, endAngle)
      return (t) => arcGenerator({ endAngle: angle(t) })
    })
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
