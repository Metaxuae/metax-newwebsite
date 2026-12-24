// Shared motion layer. Uses `motion` (the same engine Framer sites run on), so
// timings, springs and scroll-linked transforms behave like the original template.
import { animate, inView, scroll, stagger } from 'motion'

export { animate, inView, scroll, stagger }

// Template tween: { duration: .8, ease: [.23, 1, .32, 1] }
export const EASE = [0.23, 1, 0.32, 1]

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * v-appear: Framer "appear" effect (animate once when the element enters the viewport).
 * Usage: v-appear                        -> fade up 18px, 0.8s, template ease
 *        v-appear="{ y: 30, delay: .14 }"
 *        v-appear="{ x: -40, y: 0, duration: .7, amount: .1 }"
 * Options: x, y, scale, opacity (start values), delay, duration, ease, amount (0-1 visible before it fires).
 */
export const vAppear = {
  mounted(el, binding) {
    const o = { x: 0, y: 18, scale: 1, opacity: 0, delay: 0, duration: 0.8, ease: EASE, amount: 0, ...(binding.value || {}) }
    if (prefersReducedMotion()) return
    // A tall element (e.g. a long single-column list on a phone) can never show `amount` of itself in one
    // viewport, and would stay hidden forever: cap the threshold to what half a viewport can show.
    const h = el.getBoundingClientRect().height
    if (h > 0 && o.amount > 0) o.amount = Math.min(o.amount, (window.innerHeight * 0.5) / h)
    animate(el, { opacity: o.opacity, x: o.x, y: o.y, scale: o.scale }, { duration: 0 })
    el.__mxAppearStop = inView(
      el,
      () => {
        animate(el, { opacity: 1, x: 0, y: 0, scale: 1 }, { duration: o.duration, delay: o.delay, ease: o.ease })
      },
      { amount: o.amount },
    )
  },
  unmounted(el) {
    el.__mxAppearStop?.()
  },
}

/**
 * Scroll-linked (scrubbed) keyframes, like Framer's "scroll transform" effects.
 * Returns a stop function. `offset` uses motion's scroll() offset syntax, e.g.
 * ['start end', 'start start'] = from when target's top meets viewport bottom until it meets viewport top.
 * keyframes: { y: [-110, 0], opacity: [.4, 1], scale: [.8, 1] }
 */
// motion 12 maps preset offsets (e.g. ['start end', 'end start']) onto a native ViewTimeline with named
// ranges, which produced wrong progress values in Chrome. Writing the viewport edge as a percentage
// ('start 100%') keeps motion on its JS scroll tracker, which matches Framer's behaviour.
const EDGE = { start: '0%', center: '50%', end: '100%' }
export function normalizeOffset(offset) {
  return offset.map((o) => {
    if (typeof o !== 'string') return o
    const [a, b] = o.trim().split(/\s+/)
    return b === undefined ? o : `${a} ${EDGE[b] ?? b}`
  })
}

export function scrub(el, keyframes, { target, offset = ['start end', 'end start'], ease = 'linear' } = {}) {
  if (!el || prefersReducedMotion()) return () => {}
  const controls = animate(el, keyframes, { ease, duration: 1 })
  controls.pause()
  return scroll(controls, { target: target || el, offset: normalizeOffset(offset) })
}

/** Plain progress callback (0..1) for a target, for custom effects (pinned scenes, decks). */
export function onScrollProgress(target, callback, offset = ['start end', 'end start']) {
  if (!target) return () => {}
  return scroll((progress) => callback(progress), { target, offset: normalizeOffset(offset) })
}
