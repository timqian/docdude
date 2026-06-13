# DocDude

> [English](./README.md) | [中文](./README.cn.md) | 日本語 | [한국어](./README.ko.md)

DocDude はマークダウンファイルのディレクトリから静的ドキュメンテーションサイトを生成します。例えば、[chart.xkcd](https://timqian.com/chart.xkcd) のドキュメンテーションは以下のコマンドで生成されます：

```bash
npx docdude --in docs --out docs-dist --title Chart.xkcd --subtitle 'xkcd スタイルのチャートライブラリ'
```


## マークダウン形式

### フロントマター

- `title` （必須）- ページタイトル（サイドバーとコンテンツに表示）
- `slug` （オプション）- URL スラッグ（省略時はタイトルから自動生成）
- `skip` （オプション）- `true` に設定して出力から除外

### 特殊構文

**注釈コールアウト：**
```markdown
Note: このテキストは重要なノートとしてハイライトされます。
```

**コードブロック：**
```javascript
function hello() {
  console.log('Hello!');
}
```

## プログラマティック API

```javascript
import { compile } from './src/compile.js';

await compile({
  src: './docs',
  dst: './build',
  title: 'My Project',
  subtitle: 'Documentation',
  theme: 'apex',
  segment: '',
  google: ''
});
```

## プロジェクト構造

```
docdude/
├── bin/static-docs.js    # CLI エントリーポイント
├── src/
│   ├── compile.js        # コアコンパイルロジック
│   ├── markdown.js       # Markdown → HTML
│   ├── html.js           # HTML 後処理
│   ├── highlight.js      # 構文ハイライト
│   ├── inject.js         # アナリティクス挿入
│   └── theme/apex/       # デフォルトテーマ
├── package.json
└── README.md
```

## テックスタック

- **Markdown**: marked
- **フロントマター**: gray-matter
- **テンプレート**: handlebars
- **DOM**: cheerio
- **構文ハイライト**: highlight.js
- **CLI**: commander

## ストーリー

Docdude は当初、[apex/static](https://github.com/apex/static) の Node.js 再実装でした。Static は [TJ](https://github.com/tj) により 2018 年 1 月に作成され、当時は [chart.xkcd](https://github.com/timqian/chart.xkcd) のドキュメントサイトを生成するために使用していました。2026 年にドキュメントを更新しようとした際、このツールは既に使用できなくなっていました。そこで Claude Code の助けを借りて再実装し、モバイル互換性などの新機能の追加を開始しました。

## ライセンス

MIT
