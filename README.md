# 네오정보 홈페이지

주식회사 네오정보의 리뉴얼된 홈페이지입니다.

## 기술 스택

- **Next.js 16** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 유틸리티 기반 CSS
- **React 19** - 최신 React 버전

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

## 주요 기능

- 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)
- 부드러운 스크롤 애니메이션
- 모던한 UI/UX 디자인
- SEO 최적화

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
