# 블로그

Hugo로 Markdown 글을 정적 HTML로 빌드합니다. 외부 테마나 npm 패키지가 필요하지 않습니다.

## 글 작성

`content/posts/`에 Markdown 파일을 추가합니다. 예시인 `first-post.md`를 수정하고 발행할 때 `draft = false`로 바꿉니다. 로컬에 Hugo가 있다면 `hugo server -D`로 초안까지 미리 볼 수 있습니다.

## Cloudflare Pages 설정

Cloudflare Pages에서 Git 저장소 가져오기를 선택하고 `ksmsky8385/blog`를 연결합니다.

| 설정 | 값 |
| --- | --- |
| 프로덕션 브랜치 | `main` |
| 루트 디렉터리 | 저장소 루트 (기본값) |
| 빌드 명령 | `hugo --baseURL "$CF_PAGES_URL"` |
| 빌드 출력 디렉터리 | `public` |
| 빌드 환경 변수 | `HUGO_VERSION=0.147.7` (프로덕션 및 프리뷰) |

[Cloudflare Pages Hugo 배포 문서](https://developers.cloudflare.com/pages/framework-guides/deploy-a-hugo-site/)
