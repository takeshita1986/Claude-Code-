# Claude Code Master

Claude Codeの使い方を完全解説する技術ブログサイト。初心者から上級者まで段階的に学べる包括的なガイドを提供します。

## 🌟 特徴

- **充実したコンテンツ**: 12記事の実用的なClaude Code解説
- **レスポンシブデザイン**: モバイル、タブレット、デスクトップ対応
- **ダークモード対応**: ライト/ダークテーマの切り替え可能
- **SEO最適化**: サイトマップ、RSS、メタタグ完備
- **Google AdSense対応**: 収益化準備完了
- **高速ローディング**: 最適化されたアセットとフォント

## 📁 プロジェクト構造

```
websitecl/
├── index.html                          # メインページ
├── articles/                           # 記事ディレクトリ
│   ├── what-is-claude-code.html
│   ├── installation-guide.html
│   ├── react-claude-code-development.html
│   ├── nodejs-rest-api-development.html
│   └── ... (計12記事)
├── css/
│   ├── style.css                       # メインスタイル
│   └── article.css                     # 記事専用スタイル
├── js/
│   └── main.js                         # インタラクティブ機能
├── articles.json                       # 記事メタデータ
├── sitemap.xml                         # SEO用サイトマップ
├── rss.xml                            # RSS フィード
├── add-article.js                      # 記事追加支援スクリプト
├── serve.js                           # 開発サーバー
└── README.md
```

## 🚀 クイックスタート

### 1. ローカル開発サーバーを起動

```bash
# Node.js がインストールされている場合
node serve.js

# または Python を使用
python -m http.server 3000

# または VS Code Live Server 拡張機能を使用
```

ブラウザで `http://localhost:3000` を開いてサイトを確認できます。

### 2. 新しい記事を追加

```bash
# インタラクティブモードで記事作成
node add-article.js --interactive

# ヘルプを表示
node add-article.js --help
```

## 📝 記事管理

### 記事追加の手順

1. **記事メタデータの準備**
   - タイトル、説明、カテゴリー、タグを決定

2. **記事ファイルの作成**
   ```bash
   node add-article.js --interactive
   ```

3. **記事内容の編集**
   - `articles/[記事名].html` を編集
   - Prism.js でコードハイライト対応

4. **インデックスページの更新**
   - `articles.json` が自動更新
   - `index.html` に手動で記事を追加（必要に応じて）

5. **SEO ファイルの更新**
   - `sitemap.xml` に新記事を追加
   - `rss.xml` を更新

## 💰 収益化設定

### Google AdSense の設定

1. **パブリッシュャーIDの設定**
   ```html
   <!-- index.html と各記事ファイルで更新 -->
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR-PUBLISHER-ID"
        crossorigin="anonymous"></script>
   ```

2. **広告スロットIDの設定**
   ```html
   <!-- 広告ユニットごとに設定 -->
   <ins class="adsbygoogle"
        data-ad-client="ca-pub-YOUR-PUBLISHER-ID"
        data-ad-slot="YOUR-AD-SLOT-ID">
   </ins>
   ```

### 広告配置

- **ヘッダー下**: レスポンシブ広告
- **記事内**: インフィード広告（今後追加可能）
- **サイドバー**: 縦長広告（今後追加可能）

## 🎨 デザインシステム

### カラーパレット
- **プライマリー**: `#0366d6` (GitHub Blue)
- **セカンダリー**: `#586069` (Muted Gray)
- **背景**: `#ffffff` / `#0d1117` (ダークモード)
- **テキスト**: `#24292e` / `#c9d1d9` (ダークモード)

### タイポグラフィ
- **メインフォント**: Inter + Noto Sans JP
- **コードフォント**: Fira Code, Monaco, Consolas

### レスポンシブブレークポイント
- **モバイル**: 768px 以下
- **タブレット**: 1024px 以下
- **デスクトップ**: 1024px 以上

## 📊 SEO・アナリティクス

### 実装済み機能
- **サイトマップ**: `/sitemap.xml`
- **RSS フィード**: `/rss.xml`
- **Open Graph**: SNS シェア対応
- **Twitter Cards**: Twitter 最適化
- **構造化データ**: Article schema（今後実装予定）

### 今後の改善案
- Google Analytics 4 の導入
- Search Console の設定
- Core Web Vitals の最適化
- 画像の遅延読み込み

## 🛠️ 技術スタック

- **HTML5**: セマンティックマークアップ
- **CSS3**: CSS カスタムプロパティ、Grid、Flexbox
- **Vanilla JavaScript**: テーマ切り替え、検索機能
- **外部ライブラリ**:
  - Google Fonts (Inter + Noto Sans JP)
  - Font Awesome 6.5.1
  - Prism.js (シンタックスハイライト)

## 🔧 開発ツール

### 開発サーバー
```bash
node serve.js
# → http://localhost:3000 でアクセス
```

### 記事追加スクリプト
```bash
node add-article.js --interactive
# → 対話形式で新記事を作成
```

## 📈 パフォーマンス

### 最適化項目
- ✅ フォントの最適化読み込み (`font-display: swap`)
- ✅ CSS カスタムプロパティによる効率化
- ✅ 最小限の JavaScript
- ✅ 軽量な外部依存関係
- 🔄 画像最適化（今後実装）
- 🔄 CSS/JS ミニファイ（今後実装）

## 📱 対応ブラウザ

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- モバイルブラウザ対応

## 🚀 デプロイ

### 静的ホスティング対応
- Netlify
- Vercel  
- GitHub Pages
- AWS S3 + CloudFront

### 設定例（Netlify）
```toml
# netlify.toml
[build]
  publish = "."
  
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 404
```

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 🤝 コントリビューション

プルリクエストや Issue の報告を歓迎します。

---

**Claude Code Master** - AI時代の新しい開発体験を学ぼう 🚀