
# 4KPOP Admin (Decap/Netlify CMS)

## How to enable editing
1) Push this site to a Git repo (GitHub/GitLab/Bitbucket).
2) Connect the repo to Netlify and deploy.
3) In Netlify → **Site settings → Identity**: Enable Identity and Git Gateway.
4) Add yourself as a user (Invite user) and confirm via email.
5) Visit `/admin/` on your domain to log in and edit copy.

## What you can edit
- `/content/home.json`: Hero 문구, 카테고리 타이틀/설명, 하단 스트립, Hot 섹션 타이틀
- `/content/pages.json`: 서브페이지(Albums/Merch/Characters/Limited) 타이틀/리드, About/Contact/FAQ/Policies 제목/내용

저장하면 Git에 커밋 → Netlify가 자동으로 새 버전을 배포합니다.
