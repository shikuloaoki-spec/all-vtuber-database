/** Format large numbers: 1800000 → 1.8M, 500000 → 500K */
export function fmt(n) {
  if (!n) return '—'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000)     return Math.floor(n / 1_000) + 'K'
  return String(n)
}

/** CSS gradient for card banners */
export function gradient(color) {
  return `linear-gradient(135deg, ${color}cc 0%, #ec489966 100%)`
}

/** Relative time string in Japanese */
export function timeAgo(iso) {
  if (!iso) return ''
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 60)       return 'たった今'
  if (diff < 3600)     return Math.floor(diff / 60) + '分前'
  if (diff < 86400)    return Math.floor(diff / 3600) + '時間前'
  if (diff < 2592000)  return Math.floor(diff / 86400) + '日前'
  return Math.floor(diff / 2592000) + 'ヶ月前'
}

/** Generate a unique ID */
export function uid() {
  return 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)
}
