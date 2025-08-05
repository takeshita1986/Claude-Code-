#!/usr/bin/env node
/**
 * Claude Code Master - 開発サーバー
 * ローカルでサイトをテストするための軽量HTTPサーバー
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

// MIMEタイプマッピング
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.xml': 'application/xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

/**
 * HTTPサーバーを作成
 */
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;

    // ルートパスの場合はindex.htmlを表示
    if (pathname === '/') {
        pathname = '/index.html';
    }

    // ファイルパスを構築
    const filePath = path.join(__dirname, pathname);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'text/plain';

    // CORS ヘッダーを追加（開発環境用）
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // ファイルが存在するかチェック
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            // 404 Not Found
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                <head><title>404 Not Found</title></head>
                <body>
                    <h1>404 - ページが見つかりません</h1>
                    <p>リクエストされたページ <code>${pathname}</code> は存在しません。</p>
                    <a href="/">ホームに戻る</a>
                </body>
                </html>
            `);
            console.log(`❌ 404: ${pathname}`);
            return;
        }

        // ディレクトリの場合はindex.htmlを探す
        fs.stat(filePath, (err, stat) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }

            if (stat.isDirectory()) {
                const indexPath = path.join(filePath, 'index.html');
                fs.access(indexPath, fs.constants.F_OK, (err) => {
                    if (err) {
                        // ディレクトリリストを表示
                        fs.readdir(filePath, (err, files) => {
                            if (err) {
                                res.writeHead(500, { 'Content-Type': 'text/plain' });
                                res.end('Internal Server Error');
                                return;
                            }

                            res.writeHead(200, { 'Content-Type': 'text/html' });
                            res.end(`
                                <html>
                                <head><title>Directory: ${pathname}</title></head>
                                <body>
                                    <h1>Directory: ${pathname}</h1>
                                    <ul>
                                        ${files.map(file => 
                                            `<li><a href="${path.join(pathname, file)}">${file}</a></li>`
                                        ).join('')}
                                    </ul>
                                </body>
                                </html>
                            `);
                        });
                    } else {
                        // index.htmlを読み込み
                        fs.readFile(indexPath, (err, data) => {
                            if (err) {
                                res.writeHead(500, { 'Content-Type': 'text/plain' });
                                res.end('Internal Server Error');
                                return;
                            }

                            res.writeHead(200, { 'Content-Type': 'text/html' });
                            res.end(data);
                            console.log(`✅ 200: ${pathname} -> index.html`);
                        });
                    }
                });
                return;
            }

            // ファイルを読み込み
            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Internal Server Error');
                    console.log(`❌ 500: ${pathname} - ${err.message}`);
                    return;
                }

                res.writeHead(200, { 'Content-Type': contentType });
                res.end(data);
                console.log(`✅ 200: ${pathname} (${contentType})`);
            });
        });
    });
});

// サーバー起動
server.listen(PORT, HOST, () => {
    console.log('🚀 Claude Code Master 開発サーバー起動');
    console.log('=====================================');
    console.log(`📍 URL: http://${HOST}:${PORT}`);
    console.log(`📁 ルートディレクトリ: ${__dirname}`);
    console.log('');
    console.log('💡 使用方法:');
    console.log(`   - ブラウザで http://${HOST}:${PORT} を開く`);
    console.log('   - Ctrl+C で終了');
    console.log('');
    console.log('📝 ログ:');
});

// 終了時の処理
process.on('SIGINT', () => {
    console.log('\n👋 サーバーを終了します...');
    server.close(() => {
        console.log('✅ サーバーが正常に終了しました');
        process.exit(0);
    });
});

// エラーハンドリング
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.log(`❌ ポート ${PORT} は既に使用されています`);
        console.log('💡 別のポートを使用するには: PORT=3001 node serve.js');
    } else {
        console.log(`❌ サーバーエラー: ${err.message}`);
    }
    process.exit(1);
});