# MAC React Frontend

## 프로젝트 개요

MAC 데이터 시각화 서비스의 React + TypeScript + Vite 기반 프론트엔드입니다.

현재 코드는 단일 HTML 프로토타입을 실제 프론트엔드 개발이 가능한 구조로 옮긴 초기 React 전환본입니다. 화면 단위 라우팅, 도메인별 컴포넌트 분리, 공용 타입/유틸리티 정리, Tailwind CSS 기반 스타일 구성을 중심으로 정리되어 있습니다.

## 원본 프로토타입

이 프로젝트는 다음 단일 파일 HTML 프로토타입에서 전환되었습니다.

`reference/original/mac_fin.html`

원본 프로토타입에는 랜딩, 로그인, 대시보드, 차트 갤러리, 데이터 업로드, 데이터 확인, 데이터 에디터, Chart Studio, 모달, 캔버스 차트 로직이 한 파일에 포함되어 있었습니다.

현재 버전은 모든 동작을 완전히 이식하는 단계가 아니라, 프론트엔드 리드가 이어서 개발할 수 있도록 다음 항목에 집중합니다.

- React Router 기반 페이지 구조
- 도메인 기반 컴포넌트 분리
- 실제 API 호출 없는 mock state
- 명확한 TypeScript 타입 정의
- 향후 백엔드 연동 지점을 위한 TODO 주석
- Next.js 전환을 염두에 둔 `pages`, `domains`, `shared`, `app` 구조

## 기술 스택

- React
- TypeScript
- Vite
- react-router-dom
- Tailwind CSS
- xlsx placeholder for future file parsing

현재 `xlsx`를 이용한 실제 파일 파싱은 구현하지 않았습니다. 파일 업로드 화면과 `src/shared/utils/fileParser.ts`에는 향후 CSV/XLSX 파싱 및 `POST /api/datasets/upload` 연동을 위한 placeholder/TODO만 둔 상태입니다.

## 실행 방법

```bash
npm install
npm run dev
npm run build
```

## 주요 구조

```text
src/
  app/                  # 앱 진입점, RouterProvider, 라우터 설정
  pages/                # URL 라우트에 대응하는 페이지 컴포넌트
  domains/              # landing, dashboard, gallery, editor 등 도메인별 컴포넌트
  shared/               # 공용 컴포넌트, 타입, 상수, 유틸리티
  styles/               # Tailwind 글로벌 스타일
```

## 라우트

- `/` -> LandingPage
- `/login` -> LoginPage
- `/dashboard` -> DashboardPage
- `/visualizations/new` -> NewVisualizationPage
- `/tutorials/first-chart` -> TutorialFirstChartPage
- `/data-check` -> DataCheckPage
- `/editor` -> DataEditorPage
- `/academy/info` -> AcademyInfoPage
- `/academy/data-method` -> DataMethodPage
- `/academy/data-type` -> DataTypePage
- `/upload` -> FileUploadPage
- `/upload/column-mapping` -> ColumnMappingPage

## 프론트엔드 리드 요구사항 점검

- `react-router-dom` 사용: `src/app/router.tsx`에서 도메인 페이지 라우팅을 구성했습니다.
- 컴포넌트 분리: 페이지는 `src/pages`, 실제 UI 조각은 `src/domains/*/components`와 `src/shared/components`로 분리했습니다.
- 도메인 기반 폴더: landing, auth, dashboard, gallery, visualization, data-check, data-editor, chart-studio, academy, dashboard-builder, export 도메인으로 나누었습니다.
- 백엔드 호출 미구현: 현재 `fetch`/API 클라이언트 없이 mock state만 사용합니다.
- TypeScript 타입: `src/shared/types`에 chart, project, dataset, user, api 타입을 정의했습니다.
- 백엔드 연동 TODO: 프로젝트, 데이터셋 업로드, 인증 관련 예정 API를 타입 주석과 placeholder에 남겨두었습니다.
- Next.js 전환 고려: 라우트 페이지와 도메인 컴포넌트를 분리해 두어, 추후 Next.js App Router 또는 Pages Router로 옮길 때 페이지 단위 이동이 쉽도록 했습니다.

## 향후 백엔드 연동 예정 지점

- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `POST /api/datasets/upload`
- `POST /api/auth/login`
- `POST /api/auth/signup`

## 현재 범위

현재 구현은 프론트엔드 구조화와 화면 골격에 초점을 둡니다. 차트 생성 알고리즘, 실제 파일 파싱, 인증, 프로젝트 저장, 대시보드 위젯 영속화, 내보내기 기능은 후속 작업으로 남겨두었습니다.
