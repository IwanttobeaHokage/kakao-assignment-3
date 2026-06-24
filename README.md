# kakao-assignment-3 — Next.js + FastAPI Todo

2차 과제(React/Vite + 로컬스토리지)를 Next.js App Router 프론트엔드와 FastAPI 백엔드로 분리해 다시 구현한 프로젝트입니다.

## 구조

```
kakao-assignment-3/
├── frontend/   # Next.js (App Router, TypeScript, Tailwind)
└── backend/    # FastAPI + SQLAlchemy + SQLite
```

## 실행 방법

### 백엔드

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

- `http://localhost:8000` — `{"message": "Hello World"}` 확인 가능 (루트 헬스체크)
- `http://localhost:8000/docs` — Swagger API 문서

### 프론트엔드

```bash
cd frontend
npm install
npm run dev
```

- `http://localhost:3000/todos` — Todo 목록 페이지

두 서버를 모두 띄운 상태에서 프론트엔드를 사용해야 합니다.

## 환경변수

| 파일 | 변수 | 설명 |
| --- | --- | --- |
| `frontend/.env.local` | `BACKEND_URL` | FastAPI 서버 주소. Server Component/Route Handler에서만 사용되며 브라우저에 노출되지 않음 |
| `backend/.env.local` | `DATABASE_URL` | SQLite 연결 문자열 |
| `backend/.env.local` | `FRONTEND_ORIGIN` | CORS 허용 출처 |

## 구현 기능

### 기본 CRUD
- Todo 목록 조회 / 생성 / 수정(텍스트·날짜·완료 여부) / 삭제
- 빈 입력값 제출 시 클라이언트 검증 메시지 표시
- 데이터가 없을 때 빈 상태 안내 문구 표시

### 아키텍처
- `app/todos/page.tsx` 등 데이터 조회 페이지는 Server Component로, 클릭/입력 인터랙션이 필요한 부분만 `"use client"` 컴포넌트(`TodoListClient`, `TodoForm`, `TodoEditForm`, `FilterTabs`, `SearchInput`)로 분리
- `app/actions.ts`: Server Action에서 FastAPI `GET /todos`를 직접 호출 (목록·단건 조회)
- `app/api/todos/route.ts`, `app/api/todos/[todoId]/route.ts`: 클라이언트의 생성/수정/삭제 요청을 FastAPI로 전달하는 프록시. 브라우저는 FastAPI 주소를 알지 못하고 자기 자신의 `/api/*`로만 요청
- `app/todos/error.tsx`, `app/todos/loading.tsx`: 에러/로딩 바운더리

### 상태별 필터링 (도전 미션)
- 전체 / 진행 중 / 완료 탭을 `?filter=active|completed` URL 파라미터로 관리
- FastAPI `GET /todos?filter=...`에서 SQLAlchemy 쿼리로 서버 필터링 수행 (클라이언트는 필터링하지 않음)
- 새로고침, URL 직접 입력, 생성/수정 후에도 필터 유지

### 검색 (도전 미션)
- 키워드 입력 시 400ms 디바운스 후 `?search=키워드` URL 파라미터 갱신 → 과도한 요청 방지
- FastAPI `GET /todos?search=...`에서 `ILIKE`로 서버 검색, `filter`와 동시 적용 가능 (`?filter=active&search=키워드`)
- 검색어가 없으면 전체 목록으로 자동 복귀, 결과가 없으면 일반 빈 상태와 구분된 안내 문구 표시
