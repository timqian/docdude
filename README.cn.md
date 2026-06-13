# DocDude

> [English](./README.md) | 中文 | [日本語](./README.ja.md) | [한국어](./README.ko.md)

DocDude 从一个 markdown 文件目录生成静态文档网站。例如 [chart.xkcd](https://timqian.com/chart.xkcd) 文档是通过以下命令生成的：

```bash
npx docdude --in docs --out docs-dist --title Chart.xkcd --subtitle 'xkcd 风格的图表库'
```


## Markdown 格式

### 前言元数据

- `title` （必需）- 页面标题，显示在侧栏和内容中
- `slug` （可选）- URL 路径（如果省略，从标题自动生成）
- `skip` （可选）- 设置为 `true` 以从输出中排除

### 特殊语法

**注释标注：**
```markdown
Note: 这段文本将被高亮显示为重要注释。
```

**代码块：**
```javascript
function hello() {
  console.log('Hello!');
}
```

## 程序化 API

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

## 项目结构

```
docdude/
├── bin/static-docs.js    # CLI 入口点
├── src/
│   ├── compile.js        # 核心编译逻辑
│   ├── markdown.js       # Markdown → HTML
│   ├── html.js           # HTML 后处理
│   ├── highlight.js      # 语法高亮
│   ├── inject.js         # 分析注入
│   └── theme/apex/       # 默认主题
├── package.json
└── README.md
```

## 技术栈

- **Markdown**: marked
- **前言元数据**: gray-matter
- **模板引擎**: handlebars
- **DOM**: cheerio
- **代码高亮**: highlight.js
- **CLI**: commander

## 故事

Docdude 最初是 [apex/static](https://github.com/apex/static) 的 Node.js 重写。Static 由 [TJ](https://github.com/tj) 在 2018 年 1 月创建，当时我用它为 [chart.xkcd](https://github.com/timqian/chart.xkcd) 文档网站生成代码。当我在 2026 年尝试更新文档时，我发现这个工具已经无法使用。所以在 Claude Code 的帮助下，我重写了它并开始添加新功能，例如移动设备兼容性。

## 许可证

MIT
