import { useState, useEffect } from 'react'
import { useVtubers, useApiKey } from './hooks.js'
import { ALL_TAGS, TAG_META } from './data.js'
import { fmt } from './utils.js'
import { VtuberCard } from './components/VtuberCard.jsx'
import { AddModal } from './components/AddModal.jsx'
import { DetailModal, SettingsPanel } from './components/Modals.jsx'

const SORT_CYCLE  = ['newest', 'yt', 'tw']
const SORT_LABELS = { newest: '🕐 新着順', yt: '📺 YT登録数', tw: '🐦 TW順' }

export default function App() {
  const { list, loading, add, remove, update } = useVtubers()
  const [apiKey, saveApiKey] = useApiKey()

  const [search,       setSearch]       = useState('')
  const [activeTag,    setActiveTag]    = useState('')
  const [sortMode,     setSortMode]     = useState('newest')
  const [showAdd,      setShowAdd]      = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [detail,       setDetail]       = useState(null)

  // Keep detail modal in sync with list updates
  useEffect(() => {
    if (detail) {
      const updated = list.find((v) => v.id === detail.id)
      if (updated) setDetail(updated)
    }
  }, [list]) // eslint-disable-line

  const filtered = list
    .filter((v) => {
      const q = search.toLowerCase()
      return !q || v.name.toLowerCase().includes(q) || (v.org ?? '').toLowerCase().includes(q)
    })
    .filter((v) => !activeTag || (v.tags ?? []).includes(activeTag))
    .sort((a, b) => {
      if (sortMode === 'yt') return (b.yt ?? 0) - (a.yt ?? 0)
      if (sortMode === 'tw') return (b.tw ?? 0) - (a.tw ?? 0)
      return 0 // newest = insertion order (newest first)
    })

  const orgs          = new Set(list.map((v) => v.org || '個人勢'))
  const totalFollowers = list.reduce((s, v) => s + (v.yt ?? 0) + (v.tw ?? 0), 0)
  const hasKey        = !!apiKey

  const cycleSort = () =>
    setSortMode((m) => SORT_CYCLE[(SORT_CYCLE.indexOf(m) + 1) % SORT_CYCLE.length])

  return (
    <>
      {/* Fixed background layers */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 50% at 15% 15%, rgba(168,85,247,0.08), transparent 60%),
          radial-gradient(ellipse 60% 40% at 85% 80%, rgba(236,72,153,0.06), transparent 60%)
        `,
      }} />
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage:
          'linear-gradient(rgba(150,100,255,0.025) 1px, transparent 1px),' +
          'linear-gradient(90deg, rgba(150,100,255,0.025) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1380, margin: '0 auto', padding: '0 20px 60px' }}>

        {/* ── Header ── */}
        <header style={{
          padding: '24px 0 18px',
          borderBottom: '1px solid rgba(150,100,255,0.14)',
          marginBottom: 22,
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 14,
        }}>
          <div>
            <div style={{
              fontFamily: "'Zen Dots', cursive", fontSize: 22,
              background: 'linear-gradient(120deg,#a855f7,#ec4899,#06b6d4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>✦ ALL VTUBERS ✦</div>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', color: '#3d3560', textTransform: 'uppercase', marginTop: 3 }}>
              Virtual Talent Database — Community Powered
            </div>
          </div>

          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {/* Stats */}
            <div style={{ display: 'flex', gap: 20 }}>
              {[['VTubers', list.length], ['事務所', orgs.size], ['総フォロワー', fmt(totalFollowers)]].map(([lbl, val]) => (
                <div key={lbl} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Zen Dots', cursive", fontSize: 17, color: '#a855f7' }}>{val}</div>
                  <div style={{ fontSize: 9, color: '#3d3560', letterSpacing: '0.1em' }}>{lbl}</div>
                </div>
              ))}
            </div>
            {/* API key badge */}
            <button onClick={() => setShowSettings(true)} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 13px',
              background: hasKey ? 'rgba(6,182,212,0.1)' : 'rgba(168,85,247,0.1)',
              border: `1px solid ${hasKey ? 'rgba(6,182,212,0.3)' : 'rgba(168,85,247,0.3)'}`,
              borderRadius: 8,
              color: hasKey ? '#06b6d4' : '#a855f7',
              fontSize: 11, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: hasKey ? '#06b6d4' : '#a855f7',
                display: 'inline-block',
                animation: hasKey ? 'none' : 'pulse 2s infinite',
              }} />
              {hasKey ? 'YT API 接続済' : '⚙ API設定'}
            </button>
          </div>
        </header>

        {/* ── Toolbar ── */}
        <div style={{ display: 'flex', gap: 9, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 13, pointerEvents: 'none' }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="名前・事務所で検索…"
              style={{
                width: '100%', background: 'rgba(10,8,32,0.9)',
                border: '1px solid rgba(150,100,255,0.18)',
                borderRadius: 8, padding: '8px 12px 8px 34px',
                color: '#e8e0ff', fontFamily: 'inherit', fontSize: 13, outline: 'none',
              }}
            />
          </div>
          <button onClick={cycleSort} style={{
            background: 'rgba(10,8,32,0.9)', border: '1px solid rgba(150,100,255,0.18)',
            borderRadius: 8, padding: '8px 14px',
            color: '#a855f7', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
          }}>
            {SORT_LABELS[sortMode]}
          </button>
          <button onClick={() => setShowAdd(true)} style={{
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            border: 'none', borderRadius: 8, padding: '8px 18px',
            color: '#fff', fontSize: 13, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>＋ VTuberを登録</button>
        </div>

        {/* ── Tag filters ── */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20, alignItems: 'center' }}>
          <span style={{ fontSize: 10, color: '#3d3560', letterSpacing: '0.15em', textTransform: 'uppercase' }}>カテゴリ:</span>
          {['', ...ALL_TAGS].map((t) => (
            <button key={t || 'all'} onClick={() => setActiveTag(t)} style={{
              background: activeTag === t ? 'rgba(236,72,153,0.12)' : 'rgba(10,8,32,0.8)',
              border: activeTag === t ? '1px solid rgba(236,72,153,0.4)' : '1px solid rgba(150,100,255,0.18)',
              borderRadius: 20, padding: '3px 12px', fontSize: 11,
              color: activeTag === t ? '#f472b6' : '#4a4268',
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
              {t ? `${TAG_META[t].icon} ${t}` : 'すべて'}
            </button>
          ))}
        </div>

        {/* ── Grid ── */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#4a4268' }}>
            <div style={{ fontSize: 32, marginBottom: 12, animation: 'pulse 1.5s infinite' }}>🔮</div>
            <div>読み込み中…</div>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#4a4268' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🌌</div>
            <div>VTuberが見つかりません</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 15 }}>
            {filtered.map((v, i) => (
              <VtuberCard
                key={v.id} v={v} idx={i} apiKey={apiKey}
                onOpen={setDetail} onDelete={remove} onUpdate={update}
              />
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: 36, fontSize: 10, color: '#1e1a34' }}>
          ✦ データはブラウザのローカルストレージに保存されます ✦ YouTube Data API v3 対応 ✦
        </div>
      </div>

      {/* ── Modals ── */}
      {showAdd      && <AddModal      onClose={() => setShowAdd(false)}      onAdd={add}           apiKey={apiKey} />}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} onSaveKey={saveApiKey} apiKey={apiKey} list={list} onUpdate={update} />}
      {detail       && <DetailModal   onClose={() => setDetail(null)}        v={detail}             onDelete={remove} onUpdate={update} apiKey={apiKey} />}
    </>
  )
}
