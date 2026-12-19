# 게으른 노땅의 개발노트

42경산에서 배운 내용, 리눅스 개발 환경, 개인 프로젝트를 정리하는 기술 블로그입니다. Markdown 원고를 Hugo로 빌드하며 외부 테마나 npm 패키지가 필요하지 않습니다. [공개 블로그](https://blog.ksmsky8385.workers.dev/)

## 로컬 미리보기

Cloudflare와 GitHub Actions에서 사용하는 버전은 Hugo Extended 0.147.7입니다. 저장소 루트에서 실행합니다.

```sh
hugo version
hugo server -D
```

[localhost:1313](http://localhost:1313/)을 열면 파일을 저장할 때마다 화면이 갱신됩니다. `-D`는 초안까지 표시합니다. 공개할 글만 보려면 `hugo server`를 실행합니다.

Obsidian 볼트인 `content/`에서 터미널을 열었다면 `hugo server --source .. -D`로 상위 폴더의 Hugo 설정을 사용합니다.

## 글 작성

1. `content/posts/` 아래에서 대단원 폴더를 골라 Markdown 파일을 만듭니다. [라피신 글](content/posts/42gyeongsan/reviews/la-piscine.md)을 참고하세요.
2. 제목, 작성 시각, 초안 여부를 입력합니다. Hugo가 폴더 경로에 따라 카테고리와 대단원을 지정하므로 `categories`와 `chapter`는 생략합니다.
3. 초안을 미리 본 다음 공개할 때 `draft = false`로 바꿉니다.

```toml
+++
title = "터미널 설정 기록"
date = 2026-12-13T00:00:00+09:00
draft = true
+++
```

| 카테고리 | 대단원 | `content/posts/` 아래 경로 |
| --- | --- | --- |
| 42경산 | 과제 회고 | `42gyeongsan/reviews/` |
| 42경산 | 42 활동 | `42gyeongsan/activities/` |
| 42경산 | 42의 이모저모 | `42gyeongsan/stories/` |
| 리눅스 | 셸과 명령어 | `linux/shell/` |
| 리눅스 | 개발 환경 | `linux/environment/` |
| 리눅스 | 문제 해결 | `linux/troubleshooting/` |
| 개인 프로젝트 | 프로젝트 소개 | `personal-projects/introductions/` |
| 개인 프로젝트 | 개발 기록 | `personal-projects/development/` |
| 개인 프로젝트 | 배포와 운영 | `personal-projects/deployment/` |

글 주소는 기본적으로 `/posts/파일명/`입니다. 폴더를 옮겨도 주소는 유지됩니다. 서로 다른 폴더에서 파일명이 겹치면 글 상단에 고유한 `slug`를 지정하세요.

Obsidian에서는 `content/`를 보관함으로 열면 글과 카테고리 소개를 함께 편집할 수 있습니다. 사이드바의 이름, GitHub 주소, 이메일은 [hugo.toml](hugo.toml)의 `[params.profile]`에서 수정합니다. 프로필 사진은 `static/images/profile.jpg`에 있습니다.

## 빌드와 배포

`hugo --baseURL /`를 실행하면 배포용 HTML이 `public/`에 생성됩니다. GitHub의 [Hugo build 워크플로](.github/workflows/hugo-build.yml)는 `main` 푸시와 `main` 대상 PR에서 빌드를 검사합니다. **Actions → Hugo build → Run workflow**로 수동 검사도 실행할 수 있습니다.

공개 배포는 Cloudflare Workers에서 처리합니다. `ksmsky8385/blog`의 `main`에 커밋을 푸시하면 Cloudflare가 새 버전을 빌드해 게시합니다. 배포 결과와 주소는 **Workers & Pages → blog → Deployments** 및 **Domains**에서 확인합니다.

| Workers Builds 설정 | 값 |
| --- | --- |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `hugo --baseURL /` |
| Deploy command | `npx wrangler deploy --name blog --assets ./public --compatibility-date 2026-12-08` |
