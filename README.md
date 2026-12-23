# 京ふれーず ～洛中リアル・京ことば辞典～

和風モダンでポップな京ことば辞典アプリです。

- 京ことばを「直訳」と「意訳」で表示
- 142語を8ジャンルに分類。絵札と一覧を切り替え、読みや意味、例文で検索
- カードごとにカラーイラスト付き
- カード単位とサイト全体の共有ボタン付き
- 静的HTMLなので `index.html` を開くだけで動作

## Files

- `index.html`: アプリ本体
- `assets/illustrations/`: カード用イラスト
- `assets/thumbs/`: 一覧用WebP。画像追加時はリポジトリのルートで `node scripts/build-card-thumbnails.mjs` を実行（Edge または BROWSER_CHANNEL で指定するブラウザ）
- `assets/notebook.js`: 保存札、復習札、検定の最高点、着せ替え。引き継ぎの送信元は旧サイトと同じオリジンの専用ページに限定
- `assets/icons/`: ファビコン／アプリアイコン

## GitHub Pages

GitHub Pagesで公開する場合は、リポジトリの Settings から Pages を開き、Source を `Deploy from a branch`、Branch を `main / root` に設定してください。
