# MAC React Frontend

## 프로젝트 개요

MAC 데이터 시각화 서비스의 React + TypeScript + Vite 기반 프론트엔드입니다. 현재 코드는 단일 HTML 프로토타입을 실제 프론트엔드 개발이 가능한 React 구조로 전환한 초기 handoff 버전입니다.

## 원본 프로토타입

이 프로젝트는 다음 단일 파일 HTML 프로토타입에서 전환되었습니다.

`reference/original/mac_fin.html`

현재 버전은 모든 인터랙션을 완전 이식하는 단계가 아니라, React Router 구조, 도메인 기반 컴포넌트 분리, mock state, TypeScript 타입 정의에 집중합니다.

## 기술 스택

- React
- TypeScript
- Vite
- react-router-dom
- Tailwind CSS
- xlsx placeholder for future file parsing

`xlsx` 기반 CSV/XLSX 파싱은 아직 구현하지 않았습니다. 파일 업로드 UI와 `src/shared/utils/fileParser.ts`에는 향후 `POST /api/datasets/upload` 연동을 위한 placeholder만 있습니다.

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
  pages/                # URL 라우트에 대응하는 얇은 페이지 컴포넌트
  domains/              # 도메인별 UI 컴포넌트와 데이터
  shared/               # 공용 컴포넌트, 타입, 상수, 유틸리티
  styles/               # Tailwind 글로벌 스타일
```

## 라우트

| Path | Page | Description |
| --- | --- | --- |
| `/` | LandingPage | 서비스 소개, 히어로, 템플릿 미리보기, CTA |
| `/login` | LoginPage | 로그인/회원가입 UI와 소셜 로그인 placeholder |
| `/dashboard` | DashboardPage | 프로젝트, 템플릿, 차트 갤러리 탭이 있는 대시보드 |
| `/visualizations/new` | NewVisualizationPage | 파일 업로드 또는 직접 입력으로 시작하는 시각화 생성 플로우 |
| `/tutorials/first-chart` | TutorialFirstChartPage | 첫 차트 생성 흐름 안내 페이지 |
| `/data-check` | DataCheckPage | 스프레드시트 형태의 데이터 확인/정리 화면 |
| `/editor` | DataEditorPage | 원본 데이터, 대시보드, Chart Studio 탭을 포함한 편집 화면 |
| `/academy/info` | AcademyInfoPage | 학원 템플릿 기본 정보 입력 화면 |
| `/academy/data-method` | DataMethodPage | 데이터 입력 방식 선택 화면 |
| `/academy/data-type` | DataTypePage | 학원 도메인 데이터 유형 선택 화면 |
| `/upload` | FileUploadPage | 파일 선택 UI와 업로드 placeholder |
| `/upload/column-mapping` | ColumnMappingPage | 업로드 데이터 컬럼 매핑 placeholder |

## 도메인별 컴포넌트 요약

- `landing`: 랜딩 히어로, 제품 mockup, 템플릿 미리보기, CTA를 담당합니다.
- `auth`: 로그인 브랜드 패널, 소셜 로그인 버튼, 이메일 가입 폼을 담당합니다.
- `dashboard`: 대시보드 레이아웃, 사이드바, 프로젝트 목록, 템플릿 탭, 갤러리 탭을 담당합니다.
- `gallery`: 차트 갤러리 데이터, 필터, 카드, 미리보기 모달을 담당합니다.
- `visualization`: 새 시각화 생성 플로우, 진행 단계, 업로드/직접 입력 선택 UI를 담당합니다.
- `data-check`: 데이터 검수 안내, 툴바, 스프레드시트 테이블과 셀 UI를 담당합니다.
- `data-editor`: 에디터 탭 구조와 원본 데이터, 대시보드, Chart Studio 탭 조합을 담당합니다.
- `chart-studio`: 차트 캔버스, 미리보기 렌더링 유틸, 속성 패널과 설정 accordion을 담당합니다.
- `academy`: 학원 정보 입력, 과목 태그, 학생/문의 데이터 테이블, 학생 리포트 모달을 담당합니다.
- `dashboard-builder`: 대시보드 보드, 위젯, 차트 추가 패널을 담당합니다.
- `export`: 내보내기 메뉴 UI와 export placeholder를 담당합니다.

## 프론트엔드 리드 요구사항 점검

- `react-router-dom`은 `src/app/router.tsx`에서 사용합니다.
- 페이지는 `src/pages`, 실제 UI는 `src/domains/*/components`와 `src/shared/components`로 분리했습니다.
- 실제 backend fetch/API client는 아직 없습니다.
- 프로젝트, 차트, 데이터셋, 사용자, API 응답 타입은 `src/shared/types`에 정의했습니다.
- 백엔드 연동 예정 지점은 타입 주석과 placeholder TODO로 남겼습니다.
- `pages`, `domains`, `shared`, `app` 구조를 유지해 추후 Next.js 전환 시 페이지 단위 이동이 쉽도록 했습니다.

## 향후 백엔드 연동 예정 지점

- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `POST /api/datasets/upload`
- `POST /api/auth/login`
- `POST /api/auth/signup`

## 인수인계 메모

이 버전은 전체 기능 완성형 마이그레이션이 아니라 구조 중심의 React 전환본입니다. 페이지 컴포넌트는 의도적으로 얇게 유지했고, 화면 UI와 상태는 도메인 컴포넌트로 위임했습니다.

백엔드 API 연동은 이후 `src/shared/types`의 기존 타입을 기준으로 추가하는 것이 좋습니다. 전체 canvas 렌더링, racing chart, export, 대시보드 drag/resize, 인증, 파일 파싱은 TODO로 남아 있습니다.

원본 프로토타입 `reference/original/mac_fin.html`은 비교와 회귀 확인을 위해 변경하지 않고 유지해야 합니다.
