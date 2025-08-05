#!/usr/bin/env node
/**
 * Claude Code Master - 記事追加支援スクリプト
 * 新しい記事を簡単に追加するためのユーティリティ
 */

const fs = require('fs');
const path = require('path');

// 記事テンプレート
const ARTICLE_TEMPLATE = `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{TITLE}} - Claude Code Master</title>
    <meta name="description" content="{{DESCRIPTION}}">
    <meta name="keywords" content="{{KEYWORDS}}">
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/article.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css">
    
    <!-- Google AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR-PUBLISHER-ID"
         crossorigin="anonymous"></script>
    
    <!-- Open Graph -->
    <meta property="og:title" content="{{TITLE}} - Claude Code Master">
    <meta property="og:description" content="{{DESCRIPTION}}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://claude-code-master.com/articles/{{FILENAME}}.html">
    <meta property="og:site_name" content="Claude Code Master">
    
    <!-- Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{TITLE}} - Claude Code Master">
    <meta name="twitter:description" content="{{DESCRIPTION}}">
</head>
<body>
    <header class="site-header">
        <nav class="navbar">
            <div class="nav-container">
                <div class="nav-brand">
                    <a href="../" class="brand-link">
                        <i class="fas fa-code"></i>
                        <span>Claude Code Master</span>
                    </a>
                </div>
                <ul class="nav-menu">
                    <li><a href="../" class="nav-link">Home</a></li>
                    <li><a href="../#articles" class="nav-link">Articles</a></li>
                    <li><a href="../#tutorials" class="nav-link">Tutorials</a></li>
                    <li><a href="../#tips" class="nav-link">Tips</a></li>
                    <li><a href="../#about" class="nav-link">About</a></li>
                </ul>
                <div class="nav-actions">
                    <button class="search-btn" aria-label="検索">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="theme-toggle" id="theme-toggle" aria-label="テーマ切り替え">
                        <i class="fas fa-moon"></i>
                    </button>
                </div>
            </div>
        </nav>
    </header>

    <main class="main-content">
        <article class="article">
            <header class="article-header">
                <div class="article-meta">
                    <span class="article-category">{{CATEGORY}}</span>
                    <time class="article-date" datetime="{{DATE}}">{{FORMATTED_DATE}}</time>
                </div>
                <h1 class="article-title">{{TITLE}}</h1>
                <p class="article-description">{{DESCRIPTION}}</p>
                <div class="article-tags">
                    {{TAGS}}
                </div>
            </header>

            <!-- 記事内広告 -->
            <div class="ad-container ad-horizontal">
                <ins class="adsbygoogle"
                     style="display:block"
                     data-ad-client="ca-pub-YOUR-PUBLISHER-ID"
                     data-ad-slot="YOUR-AD-SLOT-ID"
                     data-ad-format="auto"
                     data-full-width-responsive="true"></ins>
                <script>
                     (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>

            <div class="article-content">
                <!-- ここに記事コンテンツを追加 -->
                <p>記事の内容をここに追加してください。</p>
            </div>
        </article>
    </main>

    <footer class="site-footer">
        <!-- フッター内容は省略 -->
    </footer>

    <script src="../js/main.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-core.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/autoloader/prism-autoloader.min.js"></script>
</body>
</html>`;

/**
 * 新しい記事を作成する
 */
function createArticle(config) {
    const {
        id,
        title,
        description,
        category,
        tags = [],
        date = new Date().toISOString().split('T')[0]
    } = config;

    // ファイル名を生成
    const filename = id || title.toLowerCase()
        .replace(/【.*?】/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();

    // テンプレートを置換
    let content = ARTICLE_TEMPLATE
        .replace(/{{TITLE}}/g, title)
        .replace(/{{DESCRIPTION}}/g, description)
        .replace(/{{CATEGORY}}/g, category)
        .replace(/{{DATE}}/g, date)
        .replace(/{{FORMATTED_DATE}}/g, formatDate(date))
        .replace(/{{FILENAME}}/g, filename)
        .replace(/{{KEYWORDS}}/g, tags.join(', '))
        .replace(/{{TAGS}}/g, tags.map(tag => `<span class="tag">#${tag}</span>`).join('\n                    '));

    // ファイルを作成
    const filepath = path.join(__dirname, 'articles', `${filename}.html`);
    fs.writeFileSync(filepath, content);

    // articles.jsonを更新
    updateArticlesJson({
        id: filename,
        title,
        description,
        category,
        date,
        tags,
        viewCount: 0,
        likeCount: 0,
        commentCount: 0,
        featured: false
    });

    console.log(\`✅ 記事を作成しました: \${filepath}\`);
    console.log(\`📝 記事を編集して内容を追加してください\`);
    console.log(\`🔗 URL: /articles/\${filename}.html\`);
}

/**
 * articles.jsonを更新
 */
function updateArticlesJson(articleData) {
    const articlesPath = path.join(__dirname, 'articles.json');
    let articles = { articles: [] };
    
    if (fs.existsSync(articlesPath)) {
        articles = JSON.parse(fs.readFileSync(articlesPath, 'utf8'));
    }

    articles.articles.unshift(articleData);
    fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2));
}

/**
 * 日付をフォーマット
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return \`\${date.getFullYear()}年\${date.getMonth() + 1}月\${date.getDate()}日\`;
}

/**
 * インタラクティブモードで記事を作成
 */
function interactiveMode() {
    const readline = require('readline');
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log('🚀 Claude Code Master - 新規記事作成');
    console.log('=====================================');

    const questions = [
        { key: 'title', question: '記事タイトル: ' },
        { key: 'description', question: '記事の説明: ' },
        { key: 'category', question: 'カテゴリー: ' },
        { key: 'tags', question: 'タグ (カンマ区切り): ' }
    ];

    const answers = {};

    function askQuestion(index) {
        if (index >= questions.length) {
            rl.close();
            
            // タグを配列に変換
            if (answers.tags) {
                answers.tags = answers.tags.split(',').map(tag => tag.trim());
            }

            createArticle(answers);
            return;
        }

        const { key, question } = questions[index];
        rl.question(question, (answer) => {
            answers[key] = answer;
            askQuestion(index + 1);
        });
    }

    askQuestion(0);
}

// コマンドライン引数を処理
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--interactive') {
    interactiveMode();
} else if (args[0] === '--help') {
    console.log(\`
Claude Code Master - 記事追加支援スクリプト

使用方法:
  node add-article.js --interactive    # インタラクティブモードで記事作成
  node add-article.js --help          # このヘルプを表示

例:
  node add-article.js --interactive

作成後の手順:
1. articles/[記事名].html を編集して内容を追加
2. index.html に記事を追加（必要に応じて）
3. sitemap.xml と rss.xml を更新
\`);
} else {
    console.log('❌ 不明なオプションです。--help でヘルプを表示します。');
}