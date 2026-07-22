# rocket-actions-app-cicd (GitHub Actions CI 버전)

Node.js/Express 샘플 앱. CI는 **GitHub Actions**(`Actions` 탭 = GitLab Pipelines 대응), CD는 **ArgoCD**.

## 흐름
```
push(main) ─▶ GitHub Actions: 이미지 빌드 ─▶ Docker Hub(:run_number)
                     │
                     └▶ config-repo(values.yaml) 태그 갱신 커밋 ─▶ ArgoCD ─▶ K8s 배포
```

## 필요한 Actions 시크릿 (Settings → Secrets and variables → Actions)
| 이름 | 값 |
|---|---|
| `DOCKERHUB_USERNAME` | computer8938 |
| `DOCKERHUB_TOKEN` | Docker Hub Access Token |
| `GH_PAT` | GitHub PAT(repo 권한) — config-repo push용 |

## 파이프라인 확인
GitHub 저장소 상단 **Actions** 탭에서 실행/로그 확인 (GitLab의 Pipelines 메뉴와 동일 역할).
