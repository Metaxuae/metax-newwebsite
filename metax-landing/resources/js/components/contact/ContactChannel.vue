<script setup>
// Template component "Contact Channel" (single "Default" variant, no hover state):
// 24px vertical padding, 1px top hairline, 40px tinted icon circle, title / description / underlined email.
// Optional: `href` + `linkLabel` replace the mailto link (e.g. the appointment booking page, opened in a new tab),
// An in-page `href` ('#name') emits `jump` instead of navigating (the page scrolls to that anchor itself),
// and `rows` adds a compact region / number table under the description (WhatsApp numbers).
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  email: { type: String, default: '' },
  href: { type: String, default: '' },
  linkLabel: { type: String, default: '' },
  rows: { type: Array, default: () => [] },
  icon: { type: String, default: 'handshake' },
})
const emit = defineEmits(['jump'])
const external = props.href.startsWith('http')
const inPage = props.href.startsWith('#')
function onLink(e) {
  if (!inPage) return
  e.preventDefault()
  emit('jump', props.href.slice(1))
}
</script>

<template>
  <div class="mx-channel">
    <div class="mx-channel__icon" :class="`mx-channel__icon--${icon}`" aria-hidden="true">
      <!-- Phosphor icons used by the template (regular weight, 1.5 stroke) -->
      <svg v-if="icon === 'handshake'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path transform="translate(3.75 12.75)" d="M 15 1.5 L 11.25 5.25 L 5.25 3.75 L 0 0" />
        <path transform="translate(6.814 5.25)" d="M 0 1.372 L 5.186 0 L 10.373 1.372" />
        <path transform="translate(0.75 5.25)" d="M 2.472 0.414 L 0.079 5.201 C -0.106 5.571 0.044 6.022 0.414 6.207 L 3 7.5 L 6.063 1.371 L 3.479 0.08 C 3.301 -0.01 3.095 -0.024 2.906 0.038 C 2.717 0.101 2.561 0.236 2.472 0.414 Z" />
        <path transform="translate(17.186 5.25)" d="M 3.064 7.5 L 5.649 6.207 C 6.019 6.022 6.169 5.571 5.984 5.201 L 3.592 0.414 C 3.502 0.236 3.346 0.101 3.157 0.038 C 2.969 -0.024 2.763 -0.01 2.585 0.08 L 0 1.371 Z" />
        <path transform="translate(9 6.75)" d="M 8.25 0 L 4.5 0 L 0.22 4.152 C 0.059 4.313 -0.021 4.539 0.005 4.765 C 0.03 4.992 0.157 5.195 0.349 5.317 C 1.991 6.366 4.219 6.293 6 4.5 L 9.75 7.5 L 11.25 6" />
        <path transform="translate(5.25 17.508)" d="M 6.381 2.742 L 2.469 1.764 L 0 0" />
      </svg>
      <!-- colour icons: lifebuoy, the official WhatsApp glyph, and a calendar -->
      <svg v-else-if="icon === 'lifebuoy'" viewBox="0 0 24 24" class="mx-channel__svg-lg">
        <circle cx="12" cy="12" r="7.6" fill="none" stroke="#fff" stroke-width="4.6" />
        <circle cx="12" cy="12" r="7.6" fill="none" stroke="#ef4444" stroke-width="4.6" stroke-dasharray="5.97 5.97" transform="rotate(-22.5 12 12)" />
        <circle cx="12" cy="12" r="9.9" fill="none" stroke="#c53030" stroke-width="0.9" />
        <circle cx="12" cy="12" r="5.3" fill="none" stroke="#c53030" stroke-width="0.9" />
      </svg>
      <svg v-else-if="icon === 'whatsapp'" viewBox="0 0 24 24" class="mx-channel__svg-wa">
        <path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
      <svg v-else-if="icon === 'calendar'" viewBox="0 0 24 24" class="mx-channel__svg-lg">
        <rect x="3" y="4.5" width="18" height="16.5" rx="3" fill="#fff" stroke="#d7cde0" stroke-width=".8" />
        <path d="M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3V9.5H3Z" fill="#7e489b" />
        <rect x="6.9" y="2.6" width="1.8" height="4" rx=".9" fill="#542a74" />
        <rect x="15.3" y="2.6" width="1.8" height="4" rx=".9" fill="#542a74" />
        <rect x="6" y="12" width="3" height="2.6" rx=".7" fill="#e9dff2" />
        <rect x="10.5" y="12" width="3" height="2.6" rx=".7" fill="#f0c27a" />
        <rect x="15" y="12" width="3" height="2.6" rx=".7" fill="#e9dff2" />
        <rect x="6" y="16" width="3" height="2.6" rx=".7" fill="#e9dff2" />
        <rect x="10.5" y="16" width="3" height="2.6" rx=".7" fill="#e9dff2" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 13.5v-.75a2.25 2.25 0 1 0-2.25-2.25" />
        <circle cx="12" cy="16.875" r=".6" fill="currentColor" stroke="none" />
      </svg>
    </div>
    <div class="mx-channel__text">
      <h2 class="mx-channel__title">{{ title }}</h2>
      <p class="mx-channel__desc">{{ description }}</p>
      <table v-if="rows.length" class="mx-channel__table">
        <tbody>
          <tr v-for="row in rows" :key="row.region">
            <th scope="row">{{ row.region }}</th>
            <td>
              <a :href="row.href" target="_blank" rel="noopener">{{ row.number }}</a>
            </td>
          </tr>
        </tbody>
      </table>
      <a
        v-if="href"
        class="mx-channel__email"
        :href="href"
        :target="external ? '_blank' : null"
        :rel="external ? 'noopener' : null"
        @click="onLink"
        >{{ linkLabel || href }}</a
      >
      <a v-else-if="email" class="mx-channel__email" :href="`mailto:${email}`">{{ email }}</a>
    </div>
  </div>
</template>

<style scoped>
.mx-channel {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px 0;
  box-shadow: inset 0 1px 0 0 var(--mx-line-strong); /* overlay hairline, like the template */
}
.mx-channel__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: var(--mx-brand-a07);
  color: var(--mx-brand);
}
.mx-channel__icon svg { display: block; width: 18px; height: 18px; }
.mx-channel__icon svg.mx-channel__svg-lg { width: 24px; height: 24px; }
.mx-channel__icon svg.mx-channel__svg-wa { width: 21px; height: 21px; }
.mx-channel__icon--lifebuoy { background: #fdecec; }
.mx-channel__icon--whatsapp { background: #25d366; box-shadow: 0 8px 16px -8px rgba(37, 211, 102, 0.8); }
.mx-channel__icon--calendar { background: #f1eaf6; }
.mx-channel__text {
  flex: 1 0 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}
.mx-channel__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-channel__desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}
.site-shell .mx-channel__email {
  display: block;
  padding-top: 2px;
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
  white-space: nowrap;
  text-decoration: underline;
  text-decoration-color: var(--mx-line-strong);
  text-underline-offset: 4px;
}
.mx-channel__table {
  width: 100%;
  margin-top: 6px;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.012em;
}
.mx-channel__table th,
.mx-channel__table td {
  padding: 4px 0;
  border-top: 1px solid var(--mx-line-strong);
  vertical-align: top;
}
.mx-channel__table th {
  padding-right: 12px;
  font-weight: 400;
  text-align: left;
  color: var(--mx-body);
}
.mx-channel__table td {
  text-align: right;
  white-space: nowrap;
}
.site-shell .mx-channel__table a {
  color: var(--mx-ink);
  text-decoration: none;
}
.site-shell .mx-channel__table a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
