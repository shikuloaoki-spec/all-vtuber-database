import { TAG_META, TAG_COLORS } from '../data.js'

// ─── TagBadge ─────────────────────────────────────────────────────────────────
export function TagBadge({ tag, small = false }) {
  const m = TAG_META[tag] ?? { cls: 'zatsu', icon: '✦' }
  const [color, bg, border] = TAG_COLORS[m.cls] ?? TAG_COLORS.zatsu
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      fontSize: small ? 10 : 11, fontWeight: 700,
      padding: small ? '2px 7px' : '3px 10px',
      borderRadius: 20, color, background: bg,
      border: `1px solid ${border}`, whiteSpace: 'nowrap',
    }}>
      {m.icon} {tag}
    </span>
  )
}

// ─── Overlay ──────────────────────────────────────────────────────────────────
export function Overlay({ onClose, children }) {
  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(6px)', zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
      }}
    >
      <div style={{
        background: 'rgba(8,6,26,0.98)',
        border: '1px solid rgba(150,100,255,0.25)',
        borderRadius: 20, width: '100%', maxWidth: 500,
        maxHeight: '90vh', overflowY: 'auto',
        animation: 'popIn 0.22s ease',
      }}>
        {children}
      </div>
    </div>
  )
}

// ─── ModalHeader ──────────────────────────────────────────────────────────────
export function ModalHeader({ title, onClose }) {
  return (
    <div style={{
      padding: '18px 22px 14px',
      borderBottom: '1px solid rgba(150,100,255,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <span style={{
        fontFamily: "'Zen Dots', cursive", fontSize: 16,
        background: 'linear-gradient(120deg,#a855f7,#ec4899)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>{title}</span>
      <button onClick={onClose} style={{
        background: 'none', border: '1px solid rgba(150,100,255,0.2)',
        borderRadius: 6, color: '#7a6e9a', width: 28, height: 28,
        cursor: 'pointer', fontSize: 13,
      }}>✕</button>
    </div>
  )
}

// ─── Field ────────────────────────────────────────────────────────────────────
export function Field({ label, children, style }) {
  return (
    <div style={{ flex: 1, marginBottom: 13, ...style }}>
      <label style={{
        display: 'block', fontSize: 10, color: '#4a4268',
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 5,
      }}>{label}</label>
      {children}
    </div>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
export const inputStyle = {
  width: '100%',
  background: 'rgba(5,4,20,0.8)',
  border: '1px solid rgba(150,100,255,0.2)',
  borderRadius: 8,
  padding: '9px 12px',
  color: '#e8e0ff',
  fontFamily: 'inherit',
  fontSize: 13,
  outline: 'none',
}

// ─── PrimaryButton ────────────────────────────────────────────────────────────
export function PrimaryButton({ children, onClick, disabled, style }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        background: 'linear-gradient(135deg,#a855f7,#ec4899)',
        border: 'none', borderRadius: 10, padding: 12,
        color: '#fff', fontSize: 14, fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', marginTop: 4,
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  )
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 10, color: '#4a4268',
      letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8,
    }}>{children}</div>
  )
}
