# 네오정보 홈페이지

주식회사 네오정보의 리뉴얼된 홈페이지입니다.

## 기술 스택

- **Next.js 16** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 유틸리티 기반 CSS
- **React 19** - 최신 React 버전

## 주요 기능

- ✨ 인터랙티브 디자인 (마우스 추적, 파티클 효과, 3D 카드)
- 📱 완전 반응형 디자인
- 🎨 현대적인 UI/UX
- ⚡ 스크롤 애니메이션 및 진행 표시
- 🌈 그라데이션 텍스트 효과

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## 로고 이미지 추가

로고 이미지 파일(`logo.png`)을 `public` 폴더에 추가해주세요.

## GitHub 배포

### 첫 배포

1. GitHub Personal Access Token 생성:
   - GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
   - `repo` 권한 선택하여 토큰 생성

2. 원격 레포지토리 설정:
   ```bash
   git remote set-url origin https://YOUR_TOKEN@github.com/ggomiabba-lab/Neo_Homepage.git
   ```

3. 코드 푸시:
   ```bash
   git push -u origin main
   ```

또는 SSH 키를 사용하는 경우:
```bash
git remote set-url origin git@github.com:ggomiabba-lab/Neo_Homepage.git
git push -u origin main
```

## 프로젝트 구조

```
├── app/              # Next.js App Router
│   ├── layout.tsx    # 루트 레이아웃
│   ├── page.tsx      # 메인 페이지
│   └── globals.css   # 전역 스타일
├── components/       # React 컴포넌트
│   ├── Header.tsx    # 헤더
│   ├── Hero.tsx      # 히어로 섹션
│   ├── Solutions.tsx # 솔루션 섹션
│   ├── About.tsx     # 회사소개 섹션
│   ├── Contact.tsx   # 연락처 섹션
│   └── Footer.tsx    # 푸터
└── public/           # 정적 파일
    └── logo.png      # 로고 이미지
```
