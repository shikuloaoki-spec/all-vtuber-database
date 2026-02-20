import { useState } from 'react'
import { ALL_TAGS, TAG_META } from '../data.js'
import { fetchYTChannel } from '../youtube.js'
import { fmt, uid } from '../utils.js'
import { Overlay, ModalHeader, Field, inputStyle, PrimaryButton } from './UI.jsx'

const EMPTY = {
  name: '', org: '', debut: '', emoji: '⭐', channelId: '',
  yt: '', tw: '', streams: '', ytlink: '', twlink: '',
  tags: [], color: '#a855f7', submitter: '',
}

export function AddModal({ onClose, onAdd, apiKey }) {
  const [form, setForm] = useState(EMPTY)
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)
  const [ytPreview, setYtPreview] = useState(null)
  const [fetching, setFetching] = useState(false)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const toggleTag = (t) =>
    set('tags', form.tags.includes(t) ? form.tags.filter((x) => x !== t) : [...form.tags, t])

  const fetchChannel = async () => {
    if (!form.channelId || !apiKey) return
    setFetching(true)
    setYtPreview(null)
    const ch = await fetchYTChannel(form.channelId, apiKey)
    if (ch?.error) {
      setYtPreview({ error: ch.error })
    } else if (ch) {
      setYtPreview(ch)
      set('yt', ch.yt)
      if (!form.name && ch.channelTitle) set('name', ch.channelTitle)
    }
    setFetching(false)
  }

  const submit = () => {
    if (!form.name.trim()) { setErr('名前は必須です'); return }
    onAdd({
      ...form,
      id: uid(),
      yt: parseInt(form.yt) || 0,
      tw: parseInt(form.tw) || 0,
      streams: parseInt(form.streams) || 0,
      submitter: form.submitter.trim() || '匿名',
      latestVideo: null,
      ytFetched: false,
    })
    setDone(true)
  }

  return (
    <Overlay onClose={onClose}>
      <ModalHeader title="VTuber を登録する" onClose={onClose} />
      <div style={{ padding: '20px 24px 24px', maxHeight: '72vh', overflowY: 'auto' }}>
        {done ? (
          <div style={{ textAlign: 'center', padding: '36px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>✨</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>登録完了！</div>
            <div style={{ fontSize: 13, color: '#7a6e9a', marginBottom: 24 }}>データベースに追加されました</div>
            <PrimaryButton onClick={onClose}>閉じる</PrimaryButton>
          </div>
        ) : (
          <>
            {err && (
              <div style={{
                color: '#f87171', fontSize: 13, marginBottom: 12,
                padding: '8px 12px', background: 'rgba(239,68,68,0.1)',
                borderRadius: 8, border: '1px solid rgba(239,68,68,0.25)',
              }}>{err}</div>
            )}

            {/* Channel ID row */}
            <Field label="YouTube チャンネルID（入力すると自動取得できます）">
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  value={form.channelId}
                  onChange={(e) => set('channelId', e.target.value)}
                  placeholder="例: UCsUj0dszADCGbF3gNrQEuSQ"
                  style={{ ...inputStyle, flex: 1, fontFamily: 'monospace', fontSize: 11 }}
                />
                {apiKey && (
                  <button
                    onClick={fetchChannel}
                    disabled={!form.channelId || fetching}
                    style={{
                      background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                      border: 'none', borderRadius: 8, padding: '9px 14px',
                      color: '#fff', fontSize: 12, fontWeight: 700,
                      cursor: form.channelId ? 'pointer' : 'not-allowed',
                      fontFamily: 'inherit', opacity: form.channelId ? 1 : 0.4,
                    }}
                  >{fetching ? '取得中…' : '▶ 取得'}</button>
                )}
              </div>
              {!apiKey && (
                <div style={{ fontSize: 11, color: '#3d3560', marginTop: 4 }}>
                  ⚙ 設定画面でAPIキーを登録すると自動取得できます
                </div>
              )}
              {ytPreview && (
                <div style={{
                  marginTop: 8, padding: '8px 12px', borderRadius: 8, fontSize: 12,
                  background: ytPreview.error ? 'rgba(239,68,68,0.1)' : 'rgba(6,182,212,0.1)',
                  border: `1px solid ${ytPreview.error ? 'rgba(239,68,68,0.3)' : 'rgba(6,182,212,0.3)'}`,
                  color: ytPreview.error ? '#f87171' : '#06b6d4',
                }}>
                  {ytPreview.error
                    ? `❌ ${ytPreview.error}`
                    : `✅ ${ytPreview.channelTitle} — ${fmt(ytPreview.yt)} 登録者`
                  }
                </div>
              )}
            </Field>

            <div style={{ display: 'flex', gap: 12 }}>
              <Field label="絵文字">
                <input value={form.emoji} onChange={(e) => set('emoji', e.target.value)} maxLength={2} placeholder="⭐" style={inputStyle} />
              </Field>
              <Field label="バナーカラー">
                <input type="color" value={form.color} onChange={(e) => set('color', e.target.value)}
                  style={{ width: '100%', height: 38, borderRadius: 8, border: '1px solid rgba(150,100,255,0.2)', background: 'transparent', cursor: 'pointer' }} />
              </Field>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <Field label="VTuber名 ＊">
                <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="例: 星街すいせい" style={inputStyle} />
              </Field>
              <Field label="所属事務所">
                <input value={form.org} onChange={(e) => set('org', e.target.value)} placeholder="例: ホロライブ" style={inputStyle} />
              </Field>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <Field label="デビュー日">
                <input type="date" value={form.debut} onChange={(e) => set('debut', e.target.value)} style={inputStyle} />
              </Field>
              <Field label="投稿者名">
                <input value={form.submitter} onChange={(e) => set('submitter', e.target.value)} placeholder="匿名でもOK" style={inputStyle} />
              </Field>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <Field label="YouTube 登録者数">
                <input type="number" value={form.yt} onChange={(e) => set('yt', e.target.value)} placeholder="例: 1800000" style={inputStyle} />
              </Field>
              <Field label="Twitterフォロワー数">
                <input type="number" value={form.tw} onChange={(e) => set('tw', e.target.value)} placeholder="例: 900000" style={inputStyle} />
              </Field>
            </div>

            <Field label="総配信数">
              <input type="number" value={form.streams} onChange={(e) => set('streams', e.target.value)} placeholder="例: 500" style={inputStyle} />
            </Field>
            <Field label="YouTube チャンネルリンク">
              <input type="url" value={form.ytlink} onChange={(e) => set('ytlink', e.target.value)} placeholder="https://youtube.com/@..." style={inputStyle} />
            </Field>
            <Field label="Twitter/X リンク">
              <input type="url" value={form.twlink} onChange={(e) => set('twlink', e.target.value)} placeholder="https://twitter.com/..." style={inputStyle} />
            </Field>

            <Field label="配信カテゴリ（複数選択可）">
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 4 }}>
                {ALL_TAGS.map((t) => (
                  <button key={t} onClick={() => toggleTag(t)} style={{
                    padding: '4px 12px', borderRadius: 20, fontSize: 12,
                    cursor: 'pointer', fontFamily: 'inherit',
                    background: form.tags.includes(t) ? 'rgba(236,72,153,0.15)' : 'rgba(10,8,32,0.8)',
                    border: form.tags.includes(t) ? '1px solid rgba(236,72,153,0.45)' : '1px solid rgba(150,100,255,0.2)',
                    color: form.tags.includes(t) ? '#f472b6' : '#7a6e9a',
                  }}>
                    {TAG_META[t].icon} {t}
                  </button>
                ))}
              </div>
            </Field>

            <PrimaryButton onClick={submit}>✦ 登録する</PrimaryButton>
          </>
        )}
      </div>
    </Overlay>
  )
}
