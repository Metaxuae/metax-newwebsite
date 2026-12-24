// Shared state for the Contact hero: the support regions, a live clock and the hovered region.
// ContactClock (the dial) and ContactClockChips (the region cards under the intro) both read it,
// so hovering a card still lights up its pin on the dial.
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Regions and numbers match the WhatsApp list on this page.
export const REGIONS = [
  { id: 'uk', label: 'UK', tz: 'Europe/London', flag: 'gb', href: 'https://wa.me/447519540886' },
  { id: 'eu', label: 'Europe', tz: 'Europe/Berlin', flag: 'eu', href: 'https://wa.me/447466495392' },
  { id: 'me', label: 'Middle East', tz: 'Asia/Dubai', flag: 'ae', href: 'https://wa.me/971505979972' },
  { id: 'na', label: 'USA / Canada', tz: 'America/Vancouver', flag: 'us', href: 'https://wa.me/17787453531' },
]

export const now = ref(Date.now())
export const hover = ref(null)

export function local(tz) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(now.value))
    const h = Number(parts.find((p) => p.type === 'hour').value)
    const m = Number(parts.find((p) => p.type === 'minute').value)
    return { h, m, text: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` }
  } catch {
    return { h: 12, m: 0, text: '--:--' }
  }
}

export const isDay = (h) => h >= 7 && h < 19

// One ticking interval, however many components use the clock.
let users = 0
let timer = 0
export function useSupportTick() {
  onMounted(() => {
    if (users++ === 0) {
      now.value = Date.now()
      timer = setInterval(() => (now.value = Date.now()), 15000)
    }
  })
  onBeforeUnmount(() => {
    if (--users === 0) clearInterval(timer)
  })
}
