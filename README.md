# Furesta Website

革新的なソリューションで、あなたのビジネスを次のレベルへ

## 📁 プロジェクト構造

```
Furesta/
├── index.html              # メインHTMLファイル
├── components/             # HTMLコンポーネント
│   ├── header.html        # ヘッダーコンポーネント
│   ├── hero.html          # ヒーローセクション
│   ├── about.html         # 概要セクション
│   ├── services.html      # サービスセクション
│   ├── news.html          # お知らせセクション
│   ├── contact.html       # お問い合わせセクション
│   └── footer.html        # フッターコンポーネント
├── styles/                 # スタイルシート
│   ├── main.css           # 基本スタイル・変数
│   ├── components.css     # コンポーネントスタイル
│   └── responsive.css     # レスポンシブ対応
├── js/                     # JavaScript
│   ├── components-loader.js  # コンポーネントローダー
│   └── main.js            # メインロジック
├── images/                 # 画像ファイル
└── assets/                 # その他のアセット
```

## 🎨 特徴

### デザイン
- モダンで洗練されたUI/UX
- レスポンシブデザイン（モバイル・タブレット・PC対応）
- スムーズなアニメーション
- アクセシビリティ対応

### 機能
- **コンポーネントベース設計**: 各セクションを独立したHTMLコンポーネントとして管理
- **動的読み込み**: JavaScriptでコンポーネントを動的に読み込み
- **スムーズスクロール**: ナビゲーションリンクのスムーズスクロール
- **レスポンシブメニュー**: モバイル用ハンバーガーメニュー
- **お問い合わせフォーム**: バリデーション付きフォーム
- **トップに戻るボタン**: スクロール時に表示
- **スクロールアニメーション**: Intersection Observerを使用

### パフォーマンス
- 画像の遅延読み込み（Lazy Loading）
- CSS変数による効率的なスタイル管理
- 最小限のJavaScript使用

## 🚀 使用方法

### 1. ローカル開発

#### Live Serverを使用（推奨）

VS Codeの拡張機能「Live Server」をインストールして使用します。

1. VS Codeで `index.html` を開く
2. 右クリック → 「Open with Live Server」を選択
3. ブラウザで自動的に開きます

#### Pythonを使用

```bash
# Python 3の場合
python -m http.server 8000

# Python 2の場合
python -m SimpleHTTPServer 8000
```

ブラウザで `http://localhost:8000` を開きます。

#### Node.jsを使用

```bash
npx serve
```

### 2. Vercelへのデプロイ

#### Vercel CLIを使用

```bash
# Vercel CLIをインストール
npm install -g vercel

# デプロイ
cd /path/to/Furesta
vercel

# 本番環境にデプロイ
vercel --prod
```

#### Vercel WebサイトからGitHubリポジトリ連携

1. GitHub にプロジェクトをプッシュ
2. [Vercel](https://vercel.com) にログイン
3. 「New Project」をクリック
4. GitHubリポジトリを選択
5. 自動的にデプロイされます

## 🛠️ カスタマイズ

### 色の変更

`styles/main.css` の CSS変数を編集します：

```css
:root {
    --primary-color: #2563eb;      /* メインカラー */
    --primary-dark: #1e40af;       /* メインカラー（濃い） */
    --accent-color: #f59e0b;       /* アクセントカラー */
}
```

### コンテンツの変更

各セクションのコンテンツは `components/` フォルダ内のHTMLファイルを編集します。

例：サービス内容を変更する場合
- `components/services.html` を編集

### 画像の追加

1. 画像を `images/` または `assets/` フォルダに配置
2. HTMLファイルで画像パスを指定

```html
<img src="images/your-image.jpg" alt="説明" loading="lazy">
```

## 📱 レスポンシブ対応

以下のブレークポイントに対応しています：

- **デスクトップ**: 1025px以上
- **タブレット**: 768px - 1024px
- **モバイル**: 768px以下
- **小型モバイル**: 480px以下

## 🔧 技術スタック

- **HTML5**: セマンティックマークアップ
- **CSS3**: CSS Grid, Flexbox, CSS変数
- **JavaScript (ES6+)**: モジュール、Promise、Fetch API
- **Google Fonts**: Noto Sans JP

## 📄 ライセンス

© 2025 Furesta. All Rights Reserved.

## 🤝 サポート

質問や問題がある場合は、以下にお問い合わせください：

- Email: info@furesta.com
- Tel: 03-1234-5678

## 📝 更新履歴

### v1.0.0 (2025-11-18)
- 初回リリース
- レスポンシブデザイン実装
- コンポーネントベース設計
- Vercelデプロイ対応
