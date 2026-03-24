# テスト株式会社 コーポレートLP

テスト株式会社の公式コーポレートランディングページです。
会社概要の紹介とお問い合わせフォームを備えたシンプルかつレスポンシブな1ページ構成のサイトです。

## デプロイURL

<!-- デプロイ後に記載 -->
Vercel URL: （デプロイ後に記載）

## 技術スタック

| 技術 | バージョン |
|------|-----------|
| Node.js | 18.x 以上 |
| Next.js | 15.x (App Router) |
| TypeScript | 5.7.x |
| Tailwind CSS | 4.x |
| React | 19.x |
| Vercel | （ホスティング） |

## セットアップ手順

### 前提条件

- Node.js 18.x 以上
- npm 9.x 以上

### 1. リポジトリをクローン

```bash
git clone <YOUR_REPO_URL>
cd <REPO_DIR>
```

### 2. 依存パッケージのインストール

```bash
npm install
```

### 3. 環境変数の設定（任意）

```bash
cp .env.example .env.local
```

本プロジェクトは外部APIを使用しないため、`.env.local` の設定は省略可能です。

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

### 5. 本番ビルドの確認

```bash
npm run build
npm start
```

## 環境変数

| 変数名 | 用途 | 取得方法 |
|--------|------|---------|
| （なし） | 現バージョンは外部APIを使用していないため環境変数は不要 | — |

将来メール送信機能を追加する場合は [Resend](https://resend.com) の `RESEND_API_KEY` を設定してください。

## デプロイ手順（Vercel）

1. GitHubにリポジトリをpush
2. [Vercel](https://vercel.com) にログインし「New Project」を選択
3. GitHubリポジトリを選択してインポート
4. Framework Preset: **Next.js** を確認（自動検出されます）
5. 環境変数: 現バージョンでは不要
6. 「Deploy」をクリック
7. `main` ブランチへのpushで自動デプロイが有効になります

## ディレクトリ構成

```
src/
  app/
    api/
      contact/route.ts    # お問い合わせ受信API (POST)
    globals.css           # グローバルスタイル
    layout.tsx            # ルートレイアウト（SEOメタデータ）
    page.tsx              # トップページ
    privacy/page.tsx      # プライバシーポリシーページ
  components/
    Header.tsx            # ヘッダー（ハンバーガーメニュー付き）
    HeroSection.tsx       # ヒーローセクション
    AboutSection.tsx      # 会社概要セクション
    ContactSection.tsx    # お問い合わせフォームセクション
    Footer.tsx            # フッター
  lib/
    validators.ts         # フォームバリデーション
    sanitize.ts           # 入力サニタイズ
    rateLimit.ts          # レート制限
  types/
    index.ts              # TypeScript 型定義
__tests__/
  validators.test.ts      # バリデーションテスト
  contact-api.test.ts     # APIテスト
  components.test.tsx     # コンポーネントテスト
  pages.test.tsx          # ページテスト
```

## ページ構成

| パス | 内容 |
|------|------|
| `/` | トップページ（ヒーロー・会社概要・お問い合わせフォーム） |
| `/privacy` | プライバシーポリシー |
| `/api/contact` | お問い合わせフォーム受信API（POST） |

## テスト実行

```bash
# 全テスト実行
npm test

# カバレッジ付き
npm run test:coverage

# Lint チェック
npm run lint
```

テストカバレッジ: Statements 100% / Branches 98.36% / Functions 100% / Lines 100%

## ライセンス

MIT License — 詳細は [LICENSE](./LICENSE) を参照してください。
