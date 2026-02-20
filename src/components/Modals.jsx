import { useState } from 'react'
import { fetchYTData, fetchYTChannel } from '../youtube.js'
import { fmt, gradient, timeAgo } from '../utils.js'
import { TagBadge, Overlay, ModalHeader, Field, inputStyle, PrimaryButton, SectionLabel } from './UI.jsx'

// ─── DetailModal ──────────────────────────────────────────────────────────────
export function DetailModal({ v, onClose, onDelete, onUpdate, apiKey }) {
  const [refreshing, setRefreshing] = useState(false)

  const refresh = async () => {
    if (!v.channelId || !apiKey) return
    setRefreshing(true)
    const { channel, video } = await fetchYTData(v.channelId, apiKey)
    if (channel && !channel.error) {
      onUpdate(v.id, {
        yt: channel.yt,
        thumbnail: channel.thumbnail,
        ytFetched: true,
        latestVideo: video,
        lastFetchedAt: new Date().toISOString(),
      })
    }
    setRefreshing(false)
  }

  return (
    <Overlay onClose={onClose}>
      <div style={{ borderRadius: 20, overflow: 'hidden' }}>
        {/* Banner */}
        <div style={{ height: 100, background: gradient(v.color || '#a855f7'), position: 'relative' }}>
          <div style={{
            position: 'absolute', bottom: -28, left: 22,
            width: 60, height: 60, borderRadius: '50%',
            border: '3px solid #04030f', background: 'rgba(10,8,32,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 30, boxShadow: '0 4px 20px rgba(0,0,0,0.6)', overflow: 'hidden',
          }}>
            {v.ytFetched && v.thumbnail
              ? <img src={v.thumbnail} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : v.emoji || '⭐'
            }
          </div>
          <button onClick={onClose} style={{
            position: 'absolute', top: 10, right: 10,
            background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 8, color: '#fff', width: 30, height: 30,
            cursor: 'pointer', fontSize: 13, backdropFilter: 'blur(4px)',
          }}>✕</button>
        </div>

        <div style={{ padding: '40px 24px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: '#7a6e9a' }}>
                {v.org || '個人勢'}{v.debut ? ' · ' + v.debut : ''}
              </div>
              {v.submitter && (
                <div style={{ fontSize: 11, color: '#3d3560', marginTop: 2 }}>登録者: {v.submitter}</div>
              )}
              {v.lastFetchedAt && (
                <div style={{ fontSize: 10, color: '#2e2848', marginTop: 2 }}>YT取得: {timeAgo(v.lastFetchedAt)}</div>
              )}
            </div>
            {apiKey && v.channelId && (
              <button onClick={refresh} disabled={refreshing} style={{
                fontSize: 11, padding: '5px 12px', borderRadius: 8,
                cursor: refreshing ? 'wait' : 'pointer', fontFamily: 'inherit',
                background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)',
                color: '#06b6d4',
              }}>
                {refreshing ? '⟳ 更新中…' : '🔄 YT更新'}
              </button>
            )}
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10,
            background: 'rgba(5,4,20,0.6)', borderRadius: 12, padding: 14,
            border: '1px solid rgba(150,100,255,0.12)', marginBottom: 16,
          }}>
            {[['📺 YouTube', v.yt], ['🐦 Twitter', v.tw], ['🎥 配信数', v.streams]].map(([lbl, val]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: '#4a4268', marginBottom: 3 }}>{lbl}</div>
                <div style={{ fontFamily: "'Zen Dots', cursive", fontSize: 17, color: '#a855f7' }}>{fmt(val)}</div>
              </div>
            ))}
          </div>

          {/* Latest video */}
          {v.latestVideo && (
            <div style={{ marginBottom: 16 }}>
              <SectionLabel>最新動画</SectionLabel>
              <a
                href={`https://youtube.com/watch?v=${v.latestVideo.videoId}`}
                target="_blank" rel="noreferrer"
                style={{
                  display: 'flex', gap: 10, textDecoration: 'none',
                  background: 'rgba(5,4,20,0.6)', border: '1px solid rgba(255,0,0,0.2)',
                  borderRadius: 10, padding: '10px 12px',
                }}
              >
                {v.latestVideo.thumbnail && (
                  <img src={v.latestVideo.thumbnail} alt="" style={{ width: 100, height: 56, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                )}
                <div>
                  <div style={{ fontSize: 11, color: '#f87171', marginBottom: 3 }}>▶ YouTube</div>
                  <div style={{ fontSize: 12, color: '#c0b4e0', lineHeight: 1.4 }}>{v.latestVideo.title}</div>
                  <div style={{ fontSize: 10, color: '#4a4268', marginTop: 3 }}>{timeAgo(v.latestVideo.publishedAt)}</div>
                </div>
              </a>
            </div>
          )}

          {/* Tags */}
          <SectionLabel>カテゴリ</SectionLabel>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {(v.tags ?? []).map((t) => <TagBadge key={t} tag={t} />)}
            {!v.tags?.length && <span style={{ color: '#3d3560', fontSize: 12 }}>未設定</span>}
          </div>

          {/* Links */}
          {(v.ytlink || v.twlink) && (
            <div style={{ marginBottom: 16 }}>
              <SectionLabel>リンク</SectionLabel>
              <div style={{ display: 'flex', gap: 8 }}>
                {v.ytlink && (
                  <a href={v.ytlink} target="_blank" rel="noreferrer" style={{
                    background: 'rgba(5,4,20,0.8)', border: '1px solid rgba(255,0,0,0.2)',
                    borderRadius: 8, padding: '7px 14px', fontSize: 12, color: '#f87171', textDecoration: 'none',
                  }}>▶ YouTube</a>
                )}
                {v.twlink && (
                  <a href={v.twlink} target="_blank" rel="noreferrer" style={{
                    background: 'rgba(5,4,20,0.8)', border: '1px solid rgba(29,155,240,0.2)',
                    borderRadius: 8, padding: '7px 14px', fontSize: 12, color: '#60a5fa', textDecoration: 'none',
                  }}>🐦 Twitter/X</a>
                )}
              </div>
            </div>
          )}

          <button
            onClick={() => { if (window.confirm('削除しますか？')) { onDelete(v.id); onClose() } }}
            style={{
              width: '100%', background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10,
              padding: 9, color: '#f87171', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
            }}
          >🗑 削除する</button>
        </div>
      </div>
    </Overlay>
  )
}

// ─── SettingsPanel ────────────────────────────────────────────────────────────
export function SettingsPanel({ apiKey, onSaveKey, onClose, list, onUpdate }) {
  const [draft, setDraft] = useState(apiKey)
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [bulkProgress, setBulkProgress] = useState(null)

  const testKey = async () => {
    setTesting(true)
    setTestResult(null)
    const res = await fetchYTChannel('UCsUj0dszADCGbF3gNrQEuSQ', draft)
    if (res?.error)  setTestResult({ ok: false, msg: res.error })
    else if (res?.yt) setTestResult({ ok: true,  msg: `接続成功！（星街すいせい: ${fmt(res.yt)} 登録者）` })
    else              setTestResult({ ok: false, msg: 'チャンネルが見つかりません' })
    setTesting(false)
  }

  const bulkFetch = async () => {
    const targets = list.filter((v) => v.channelId && draft)
    if (!targets.length) { alert('ChannelIDが設定されているVTuberがいません'); return }
    setBulkProgress({ done: 0, total: targets.length })
    for (let i = 0; i < targets.length; i++) {
      const v = targets[i]
      const { channel, video } = await fetchYTData(v.channelId, draft)
      if (channel && !channel.error) {
        onUpdate(v.id, {
          yt: channel.yt,
          thumbnail: channel.thumbnail,
          ytFetched: true,
          latestVideo: video,
          lastFetchedAt: new Date().toISOString(),
        })
      }
      setBulkProgress({ done: i + 1, total: targets.length })
      await new Promise((r) => setTimeout(r, 350)) // rate-limit
    }
    setBulkProgress(null)
  }

  return (
    <Overlay onClose={onClose}>
      <ModalHeader title="⚙ YouTube API 設定" onClose={onClose} />
      <div style={{ padding: '20px 24px 28px' }}>

        {/* Guide */}
        <div style={{
          background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.2)',
          borderRadius: 10, padding: '14px 16px', marginBottom: 20,
          fontSize: 12, color: '#a78bfa', lineHeight: 1.75,
        }}>
          <strong style={{ color: '#c084fc' }}>📋 APIキーの取得手順：</strong><br />
          1. <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" style={{ color: '#06b6d4' }}>Google Cloud Console</a> を開く<br />
          2. 新しいプロジェクトを作成<br />
          3. 「APIとサービス」→「<strong>YouTube Data API v3</strong>」を有効化<br />
          4. 「認証情報」→「APIキーを作成」でコピー<br />
          <span style={{ color: '#4a4268' }}>※ 無料: 1日10,000ユニット（約50〜100件取得可能）</span>
        </div>

        <Field label="YouTube Data API v3 キー">
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="password" value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="AIza..."
              style={{ ...inputStyle, flex: 1, fontFamily: 'monospace', fontSize: 12 }}
            />
            <button onClick={testKey} disabled={!draft || testing} style={{
              background: 'linear-gradient(135deg,#a855f7,#ec4899)',
              border: 'none', borderRadius: 8, padding: '9px 16px',
              color: '#fff', fontSize: 12, fontWeight: 700,
              cursor: draft ? 'pointer' : 'not-allowed',
              fontFamily: 'inherit', opacity: draft ? 1 : 0.4,
            }}>
              {testing ? '確認中…' : 'テスト'}
            </button>
          </div>
        </Field>

        {testResult && (
          <div style={{
            fontSize: 12, padding: '8px 12px', borderRadius: 8, marginBottom: 14,
            background: testResult.ok ? 'rgba(52,211,153,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${testResult.ok ? 'rgba(52,211,153,0.3)' : 'rgba(239,68,68,0.3)'}`,
            color: testResult.ok ? '#34d399' : '#f87171',
          }}>
            {testResult.ok ? '✅ ' : '❌ '}{testResult.msg}
          </div>
        )}

        <PrimaryButton
          onClick={() => { onSaveKey(draft); setTestResult({ ok: true, msg: '保存しました' }) }}
        >🔑 APIキーを保存する</PrimaryButton>

        {/* Bulk fetch */}
        <div style={{ borderTop: '1px solid rgba(150,100,255,0.15)', marginTop: 20, paddingTop: 18 }}>
          <div style={{ fontSize: 11, color: '#4a4268', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
            一括データ更新
          </div>
          <p style={{ fontSize: 12, color: '#7a6e9a', marginBottom: 12, lineHeight: 1.6 }}>
            ChannelIDが登録されている全VTuberの<br />登録者数と最新動画を一括で取得します。
          </p>
          {bulkProgress ? (
            <div>
              <div style={{ height: 6, background: 'rgba(150,100,255,0.15)', borderRadius: 3, marginBottom: 8, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: 'linear-gradient(90deg,#a855f7,#ec4899)',
                  borderRadius: 3, width: `${(bulkProgress.done / bulkProgress.total) * 100}%`,
                  transition: 'width 0.3s',
                }} />
              </div>
              <div style={{ fontSize: 12, color: '#a855f7', textAlign: 'center' }}>
                {bulkProgress.done} / {bulkProgress.total} 完了
              </div>
            </div>
          ) : (
            <button onClick={bulkFetch} disabled={!draft} style={{
              width: '100%', background: 'rgba(6,182,212,0.15)',
              border: '1px solid rgba(6,182,212,0.3)', borderRadius: 10,
              padding: 12, color: '#06b6d4', fontSize: 14, fontWeight: 700,
              cursor: draft ? 'pointer' : 'not-allowed',
              fontFamily: 'inherit', opacity: draft ? 1 : 0.4,
            }}>🔄 全件データ更新</button>
          )}
        </div>
      </div>
    </Overlay>
  )
}
