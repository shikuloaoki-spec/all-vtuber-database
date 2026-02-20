export const TAG_META = {
  'ゲーム':   { cls: 'game',     icon: '🎮' },
  '歌':       { cls: 'singing',  icon: '🎵' },
  '雑談':     { cls: 'zatsu',    icon: '💬' },
  'お絵描き': { cls: 'art',      icon: '🎨' },
  '料理':     { cls: 'cooking',  icon: '🍳' },
  'コラボ':   { cls: 'collab',   icon: '🤝' },
  'ASMR':     { cls: 'asmr',     icon: '🎧' },
  '歌枠':     { cls: 'utawaku',  icon: '🎤' },
}

export const ALL_TAGS = Object.keys(TAG_META)

export const TAG_COLORS = {
  game:    ['#06b6d4', 'rgba(6,182,212,0.15)',   'rgba(6,182,212,0.35)'],
  singing: ['#f472b6', 'rgba(244,114,182,0.15)', 'rgba(244,114,182,0.35)'],
  zatsu:   ['#a78bfa', 'rgba(167,139,250,0.15)', 'rgba(167,139,250,0.35)'],
  art:     ['#fbbf24', 'rgba(251,191,36,0.15)',  'rgba(251,191,36,0.35)'],
  cooking: ['#34d399', 'rgba(52,211,153,0.15)',  'rgba(52,211,153,0.35)'],
  collab:  ['#fb923c', 'rgba(251,146,60,0.15)',  'rgba(251,146,60,0.35)'],
  asmr:    ['#e879f9', 'rgba(232,121,249,0.15)', 'rgba(232,121,249,0.35)'],
  utawaku: ['#f87171', 'rgba(248,113,113,0.15)', 'rgba(248,113,113,0.35)'],
}

export const SAMPLE_DATA = [
  {
    id: 's1', name: '星街すいせい', org: 'ホロライブ', debut: '2018-03-22',
    emoji: '☄️', channelId: 'UCsUj0dszADCGbF3gNrQEuSQ',
    yt: 1800000, tw: 1500000, streams: 1200,
    ytlink: 'https://www.youtube.com/@HoshimachiSuisei',
    twlink: 'https://twitter.com/suisei_hosimati',
    tags: ['歌', 'ゲーム', '雑談'], color: '#6366f1',
    submitter: '管理者', latestVideo: null, ytFetched: false,
  },
  {
    id: 's2', name: '宝鐘マリン', org: 'ホロライブ', debut: '2019-08-11',
    emoji: '⚓', channelId: 'UCCzUftO8KOVkV4-Nzuwys9g',
    yt: 2500000, tw: 1800000, streams: 1800,
    ytlink: '', twlink: '',
    tags: ['雑談', 'ゲーム', 'コラボ'], color: '#ec4899',
    submitter: '管理者', latestVideo: null, ytFetched: false,
  },
  {
    id: 's3', name: '月ノ美兎', org: 'にじさんじ', debut: '2018-02-10',
    emoji: '🐰', channelId: '',
    yt: 900000, tw: 800000, streams: 1500,
    ytlink: '', twlink: '',
    tags: ['雑談', 'ゲーム', 'お絵描き'], color: '#8b5cf6',
    submitter: '管理者', latestVideo: null, ytFetched: false,
  },
  {
    id: 's4', name: '不知火フレア', org: 'ホロライブ', debut: '2019-08-08',
    emoji: '🔥', channelId: '',
    yt: 800000, tw: 700000, streams: 2000,
    ytlink: '', twlink: '',
    tags: ['ゲーム', '歌', '雑談'], color: '#f97316',
    submitter: '管理者', latestVideo: null, ytFetched: false,
  },
  {
    id: 's5', name: '家長むぎ', org: 'ホロスターズ', debut: '2023-07-09',
    emoji: '🌾', channelId: '',
    yt: 150000, tw: 120000, streams: 300,
    ytlink: '', twlink: '',
    tags: ['ゲーム', '歌', '料理'], color: '#22c55e',
    submitter: '管理者', latestVideo: null, ytFetched: false,
  },
]
