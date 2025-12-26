# 화상회의 MVP 프로젝트

LiveKit 기반 간단한 화상회의 시스템

## 프로젝트 구조

```
temp-server/
├── fe/                    # Next.js Frontend
├── backend/               # NestJS Backend (추후 추가)
├── docker-compose.yml     # Docker 설정
├── livekit.yaml          # LiveKit 서버 설정
└── .env.example          # 환경변수 예시
```

## 🚀 빠른 시작

### 1. Docker로 LiveKit 서버 실행

```bash
# 루트 폴더에서
docker-compose up -d

# 로그 확인
docker-compose logs -f livekit
```

### 2. 환경변수 설정

```bash
# .env 파일 생성
cp .env.example .env
```

### 3. Frontend 실행

```bash
cd fe
npm install
npm run dev
```

## 📝 주요 포트

- **LiveKit 서버**: http://localhost:7880
- **Frontend (Next.js)**: http://localhost:3000
- **Backend (NestJS)**: http://localhost:3001 (추후)

## 🔧 LiveKit 서버 확인

브라우저에서 접속:

```
http://localhost:7880
```

"LiveKit Server" 메시지가 보이면 성공!

## 📚 다음 단계

1. [ ] Backend (NestJS) Token 발급 API 구현
2. [ ] Frontend LiveKit 클라이언트 통합
3. [ ] 비디오 UI 컴포넌트 제작
