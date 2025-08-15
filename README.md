# 🚀 Coolify Next.js Login App

Coolify 배포를 위한 Next.js + Prisma + PostgreSQL 로그인 애플리케이션

## ✨ 주요 기능

- 🎨 **현대적인 UI**: Next.js 14 + Tailwind CSS
- 🔐 **안전한 인증**: bcrypt 비밀번호 암호화
- 🗄️ **데이터베이스**: PostgreSQL + Prisma ORM
- 📱 **반응형 디자인**: 모바일/데스크톱 최적화
- ⚡ **자동 배포**: Coolify 완벽 지원

## 🔧 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: bcrypt, 쿠키 기반 세션
- **Deployment**: Coolify

## 📖 페이지 구조

- `/` - 홈페이지 (통계 및 소개)
- `/login` - 로그인 페이지
- `/register` - 회원가입 페이지
- `/dashboard` - 로그인 후 대시보드

## 🛠️ API 엔드포인트

- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃
- `GET /api/auth/me` - 현재 사용자 정보

## 🌐 환경 변수

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"

# Application
NODE_ENV=production
NEXTAUTH_SECRET=your-super-secret-key
NEXTAUTH_URL=https://your-domain.com

# Coolify auto-generated
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=coolify_nextjs
DB_USER=postgres
DB_PASSWORD=password
DB_URL="postgresql://postgres:password@localhost:5432/coolify_nextjs"
```

## 🚀 로컬 개발

```bash
# 의존성 설치
npm install

# Prisma 클라이언트 생성
npm run db:generate

# 데이터베이스 스키마 동기화
npm run db:push

# 개발 서버 시작
npm run dev
```

## 📦 Coolify 배포

1. **프로젝트 생성**: Coolify에서 Git 저장소 연결
2. **환경 변수 설정**: DATABASE_URL 등 필요한 변수 설정
3. **자동 배포**: Git push 시 자동 빌드 및 배포

### 빌드 명령어

```bash
npm run build
```

### 시작 명령어

```bash
npm start
```

## 📋 사용 방법

1. **회원가입**: `/register`에서 새 계정 생성
2. **로그인**: `/login`에서 계정으로 로그인
3. **대시보드**: 로그인 후 `/dashboard`에서 사용자 정보 확인

## 🔒 보안 기능

- ✅ 비밀번호 bcrypt 암호화
- ✅ 세션 기반 인증
- ✅ HTTPS 쿠키 (프로덕션)
- ✅ SQL 인젝션 방지 (Prisma)
- ✅ XSS 방지

## 🗄️ 데이터베이스 스키마

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  username  String   @unique
  password  String
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 📱 반응형 지원

- 📱 모바일 (320px+)
- 📱 태블릿 (768px+)
- 💻 데스크톱 (1024px+)

## 🎯 Coolify 최적화

- ✅ Standalone output 설정
- ✅ 환경 변수 자동 감지
- ✅ PostgreSQL 자동 연결
- ✅ SSL 인증서 자동 적용
- ✅ 도메인 자동 생성

---

Made with ❤️ for Coolify deployment