# ✦ ALL VTUBERS

**コミュニティで作るVTuberデータベース**

誰でもVTuberを登録・閲覧できる、YouTube APIと連携したオープンデータベースです。

![Preview](https://img.shields.io/badge/React-18-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite) ![License](https://img.shields.io/badge/license-MIT-green)

---

## 🚀 機能

- **誰でも登録可能** — フォームを入力するだけでVTuberを即公開
- **YouTube API連携** — 登録者数・最新動画をリアルタイム取得
- **一括更新** — ChannelIDが登録済みの全VTuberを一度に更新
- **検索・フィルター** — 名前・事務所・カテゴリで絞り込み
- **永続ストレージ** — データはブラウザのlocalStorageに保存
- **レスポンシブ対応** — モバイル・PC両対応

## 📦 セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# ビルドのプレビュー
npm run preview
```

## 🔑 YouTube API キーの設定

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成
2. **YouTube Data API v3** を有効化
3. 認証情報からAPIキーを発行
4. アプリ内の「⚙ API設定」ボタンからキーを入力

> **無料枠:** 1日10,000ユニット（約50〜100件の取得が可能）

## 🌐 GitHub Pages へのデプロイ

```bash
# gh-pages パッケージのインストール
npm install --save-dev gh-pages

# package.json の scripts に追加:
# "deploy": "gh-pages -d dist"

# ビルド & デプロイ
npm run build && npm run deploy
```

または **GitHub Actions** を使った自動デプロイ（`.github/workflows/deploy.yml` を参照）

## 📁 ディレクトリ構成

```
all-vtubers/
├── public/
│   └── vtuber.svg          # ファビコン
├── src/
│   ├── components/
│   │   ├── AddModal.jsx    # VTuber登録フォーム
│   │   ├── Modals.jsx      # 詳細・設定モーダル
│   │   ├── UI.jsx          # 共通UIコンポーネント
│   │   └── VtuberCard.jsx  # カードコンポーネント
│   ├── App.jsx             # メインアプリ
│   ├── data.js             # サンプルデータ・定数
│   ├── hooks.js            # カスタムフック
│   ├── index.css           # グローバルスタイル
│   ├── main.jsx            # エントリーポイント
│   ├── utils.js            # ユーティリティ関数
│   └── youtube.js          # YouTube API クライアント
├── index.html
├── package.json
└── vite.config.js
```

## 🤝 コントリビュート

プルリクエスト・Issue歓迎です！

## 📄 ライセンス

MIT
