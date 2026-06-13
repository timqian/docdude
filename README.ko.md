# DocDude

> [English](./README.md) | [中文](./README.cn.md) | [日本語](./README.ja.md) | 한국어

DocDude는 마크다운 파일 디렉토리에서 정적 문서 웹사이트를 생성합니다. 예를 들어 [chart.xkcd](https://timqian.com/chart.xkcd) 문서는 다음과 같이 생성됩니다:

```bash
npx docdude --in docs --out docs-dist --title Chart.xkcd --subtitle 'xkcd 스타일 차트 라이브러리'
```


## 마크다운 형식

### 프론트매터

- `title` (필수) - 페이지 제목 (사이드바 및 콘텐츠에 표시)
- `slug` (선택사항) - URL 슬러그 (생략 시 제목에서 자동 생성)
- `skip` (선택사항) - 출력에서 제외하려면 `true`로 설정

### 특수 구문

**참고 콜아웃:**
```markdown
Note: 이 텍스트는 중요한 참고사항으로 강조됩니다.
```

**코드 블록:**
```javascript
function hello() {
  console.log('Hello!');
}
```

## 프로그래매틱 API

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

## 프로젝트 구조

```
docdude/
├── bin/static-docs.js    # CLI 진입점
├── src/
│   ├── compile.js        # 핵심 컴파일 로직
│   ├── markdown.js       # Markdown → HTML
│   ├── html.js           # HTML 후처리
│   ├── highlight.js      # 구문 강조
│   ├── inject.js         # 분석 주입
│   └── theme/apex/       # 기본 테마
├── package.json
└── README.md
```

## 기술 스택

- **Markdown**: marked
- **프론트매터**: gray-matter
- **템플릿 엔진**: handlebars
- **DOM**: cheerio
- **구문 강조**: highlight.js
- **CLI**: commander

## 스토리

Docdude는 원래 [apex/static](https://github.com/apex/static)의 Node.js 재작성본입니다. Static은 [TJ](https://github.com/tj)에 의해 2018년 1월에 만들어졌으며, 당시 [chart.xkcd](https://github.com/timqian/chart.xkcd) 문서 사이트를 생성하기 위해 사용했습니다. 2026년에 문서를 업데이트하려고 시도했을 때 이 도구가 더 이상 사용할 수 없음을 발견했습니다. 그래서 Claude Code의 도움을 받아 다시 작성하고 모바일 호환성과 같은 새로운 기능을 추가하기 시작했습니다.

## 라이선스

MIT
