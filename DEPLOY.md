# 배포 가이드

이 프로젝트를 무료로 배포하는 방법입니다.

## 🚀 방법 1: Vercel (추천 - 가장 쉬움)

Vercel은 Next.js를 만든 회사이며, 무료 플랜을 제공합니다.

### 단계별 가이드:

1. **GitHub에 프로젝트 업로드**
   ```bash
   cd /Users/lisam/cursorstudy/0115/my-shopping
   git init
   git add .
   git commit -m "Initial commit"
   ```
   
   GitHub에서 새 저장소를 만들고:
   ```bash
   git remote add origin https://github.com/사용자명/저장소명.git
   git push -u origin main
   ```

2. **Vercel에 배포**
   - [vercel.com](https://vercel.com)에 가입 (GitHub 계정으로 로그인 가능)
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정 확인 (자동으로 Next.js 감지)
   - "Deploy" 클릭
   - 약 1-2분 후 배포 완료!

3. **자동 배포**
   - GitHub에 push할 때마다 자동으로 재배포됩니다
   - 무료 플랜: 무제한 배포, 커스텀 도메인 가능

---

## 🌐 방법 2: Netlify

Netlify도 무료 플랜을 제공합니다.

1. **GitHub에 프로젝트 업로드** (위와 동일)

2. **Netlify에 배포**
   - [netlify.com](https://netlify.com)에 가입
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - "Deploy site" 클릭

---

## 🚂 방법 3: Railway

Railway는 무료 크레딧을 제공합니다.

1. **GitHub에 프로젝트 업로드**

2. **Railway에 배포**
   - [railway.app](https://railway.app)에 가입
   - "New Project" → "Deploy from GitHub repo"
   - 저장소 선택
   - 자동으로 빌드 및 배포

---

## 📦 방법 4: Render

Render도 무료 플랜을 제공합니다.

1. **GitHub에 프로젝트 업로드**

2. **Render에 배포**
   - [render.com](https://render.com)에 가입
   - "New +" → "Web Service"
   - GitHub 저장소 연결
   - 설정:
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`
   - "Create Web Service" 클릭

---

## ⚡ 빠른 배포 (Vercel CLI 사용)

터미널에서 직접 배포할 수도 있습니다:

```bash
cd /Users/lisam/cursorstudy/0115/my-shopping
npm install -g vercel
vercel login
vercel
```

첫 배포 후:
```bash
vercel --prod  # 프로덕션 배포
```

---

## 📝 배포 전 체크리스트

- [ ] `.gitignore` 파일 확인 (node_modules 등 제외)
- [ ] 환경 변수가 있다면 Vercel/배포 플랫폼에 설정
- [ ] `package.json`의 빌드 스크립트 확인
- [ ] 외부 이미지 URL이 올바른지 확인 (Unsplash 등)

---

## 🎯 추천

**Vercel을 추천하는 이유:**
- ✅ Next.js와 완벽한 통합
- ✅ 가장 빠른 배포 속도
- ✅ 자동 HTTPS
- ✅ 무료 커스텀 도메인
- ✅ 무제한 배포
- ✅ 프리뷰 배포 (PR마다 자동 배포)

---

## 💡 팁

1. **환경 변수 설정**: Vercel 대시보드 → Settings → Environment Variables
2. **도메인 연결**: Settings → Domains에서 커스텀 도메인 추가 가능
3. **성능 모니터링**: Vercel Analytics가 이미 포함되어 있음 (`@vercel/analytics`)
