// Round-cropped flag artwork (60x40 viewBox) shared by the hero network and the accounts widget.
const EU_STARS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6
  return `<circle cx="${(30 + 11 * Math.sin(a)).toFixed(2)}" cy="${(20 - 11 * Math.cos(a)).toFixed(2)}" r="1.9" fill="#FFCC00"/>`
}).join('')
const US_STRIPES = Array.from({ length: 6 }, (_, i) => `<rect y="${((2 * i + 1) * 40) / 13}" width="60" height="${40 / 13}" fill="#fff"/>`).join('')
export const FLAGS = {
  gb: '<rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0 0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/>',
  eu: `<rect width="60" height="40" fill="#003399"/>${EU_STARS}`,
  us: `<rect width="60" height="40" fill="#B22234"/>${US_STRIPES}<rect width="28" height="${(40 / 13) * 7}" fill="#3C3B6E"/>`,
  ae: '<rect width="60" height="40" fill="#fff"/><rect width="60" height="13.4" fill="#00732F"/><rect y="26.6" width="60" height="13.4" fill="#000"/><rect width="17" height="40" fill="#FF0000"/>',
}
