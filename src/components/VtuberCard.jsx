import { useState } from 'react'
import { TagBadge } from './UI.jsx'
import { fetchYTData } from '../youtube.js'
import { fmt, gradient, timeAgo } from '../utils.js'

export function VtuberCard({ v, onOpen, onDelete, onUpdate, apiKey, idx }) {
  const [fetching, setFetching] = useState(false)

  const refreshCard = async (e) => {
    e.stopPropagation()
    if (!v.channelId || !apiKey) return
    setFetching(true)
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
    setFetching(false)
  }

  return (
    <div
      onClick={() => onOpen(v)}
      className="vtuber-card"
      style={{
        background: 'rgba(10,8,32,0.85)',
        border: '1px solid rgba(150,100,255,0.18)',
        borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
        animation: `fadeUp 0.4s ${idx * 0.04}s both`,
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 16px 48px rgba(168,85,247,0.22)'
        e.currentTarget.style.borderColor = 'rgba(168,85,247,0.45)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = ''
        e.currentTarget.style.borderColor = 'rgba(150,100,255,0.18)'
      }}
    >
      {/* Banner */}
      <div style={{ height: 72, background: gradient(v.color || '#a855f7'), position: 'relative' }}>
        <div style={{
          position: 'absolute', bottom: -22, left: 14,
          width: 46, height: 46, borderRadius: '50%',
          border: '3px solid #04030f', background: 'rgba(10,8,32,0.95)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, boxShadow: '0 4px 14px rgba(0,0,0,0.5)', overflow: 'hidden',
        }}>
          {v.ytFetched && v.thumbnail
            ? <img src={v.thumbnail} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : v.emoji || '⭐'
          }
        </div>
        {v.debut && (
          <div style={{
            position: 'absolute', top: 8, right: 8, fontSize: 9,
            color: 'rgba(255,255,255,0.65)', background: 'rgba(0,0,0,0.45)',
            padding: '1px 7px', borderRadius: 20, backdropFilter: 'blur(4px)',
          }}>{v.debut.slice(0, 7)}</div>
        )}
        {v.ytFetched && (
          <div style={{
            position: 'absolute', bottom: 6, right: 8, fontSize: 9,
            color: '#06b6d4', background: 'rgba(6,182,212,0.12)',
            padding: '1px 7px', borderRadius: 20, border: '1px solid rgba(6,182,212,0.25)',
          }}>✓ YT連携</div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '30px 14px 13px' }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 1 }}>{v.name}</div>
        <div style={{ fontSize: 11, color: '#7a6e9a', marginBottom: 8 }}>
          {v.org || '個人勢'}
          {v.submitter && v.submitter !== '管理者' && (
            <span style={{ marginLeft: 5, color: '#2e2848', fontSize: 10 }}>by {v.submitter}</span>
          )}
        </div>

        {/* Latest video */}
        {v.latestVideo && (
          <a
            href={`https://youtube.com/watch?v=${v.latestVideo.videoId}`}
            target="_blank" rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex', gap: 7, alignItems: 'center', marginBottom: 9,
              textDecoration: 'none', background: 'rgba(5,4,20,0.6)',
              border: '1px solid rgba(255,0,0,0.18)', borderRadius: 7, padding: '5px 7px',
            }}
          >
            {v.latestVideo.thumbnail && (
              <img src={v.latestVideo.thumbnail} alt="" style={{ width: 54, height: 30, objectFit: 'cover', borderRadius: 3, flexShrink: 0 }} />
            )}
            <div>
              <div style={{ fontSize: 9, color: '#f87171', marginBottom: 1 }}>▶ 最新動画</div>
              <div style={{
                fontSize: 10, color: '#c0b4e0', lineHeight: 1.3,
                display: '-webkit-box', WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}>{v.latestVideo.title}</div>
              <div style={{ fontSize: 9, color: '#3d3560', marginTop: 1 }}>{timeAgo(v.latestVideo.publishedAt)}</div>
            </div>
          </a>
        )}

        {/* Tags */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 9 }}>
          {(v.tags ?? []).map((t) => <TagBadge key={t} tag={t} small />)}
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 8, padding: '7px 0',
          borderTop: '1px solid rgba(150,100,255,0.12)', marginBottom: 9,
        }}>
          {[['YT', v.yt], ['TW', v.tw], ['配信', v.streams]].map(([lbl, val]) => (
            <div key={lbl} style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ fontFamily: "'Zen Dots', cursive", fontSize: 12, color: '#a855f7' }}>{fmt(val)}</div>
              <div style={{ fontSize: 9, color: '#3d3560' }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
          {apiKey && v.channelId ? (
            <button onClick={refreshCard} disabled={fetching} style={{
              fontSize: 10, padding: '2px 9px', borderRadius: 20,
              cursor: fetching ? 'wait' : 'pointer', fontFamily: 'inherit',
              background: v.ytFetched ? 'rgba(6,182,212,0.1)' : 'rgba(168,85,247,0.1)',
              border: v.ytFetched ? '1px solid rgba(6,182,212,0.3)' : '1px solid rgba(168,85,247,0.3)',
              color: v.ytFetched ? '#06b6d4' : '#a855f7',
            }}>
              {fetching ? '⟳ …' : v.ytFetched ? `✓ ${timeAgo(v.lastFetchedAt)}` : '▶ YT取得'}
            </button>
          ) : (
            <span style={{
              fontSize: 10, color: '#2e2848', padding: '2px 8px',
              background: 'rgba(150,100,255,0.06)', borderRadius: 20,
              border: '1px solid rgba(150,100,255,0.1)',
            }}>
              {apiKey ? 'ChannelID未設定' : '🔑 API未設定'}
            </span>
          )}
          {v.ytlink && (
            <a href={v.ytlink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={linkSt}>YT</a>
          )}
          {v.twlink && (
            <a href={v.twlink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={linkSt}>TW</a>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); if (window.confirm('削除しますか？')) onDelete(v.id) }}
            style={{ ...linkSt, border: '1px solid rgba(239,68,68,0.18)', color: '#5a5278', cursor: 'pointer', background: 'none' }}
          >🗑</button>
        </div>
      </div>
    </div>
  )
}

const linkSt = {
  fontSize: 10, padding: '2px 8px', borderRadius: 5,
  background: 'rgba(10,8,45,0.8)', border: '1px solid rgba(150,100,255,0.18)',
  color: '#7a6e9a', textDecoration: 'none',
}
