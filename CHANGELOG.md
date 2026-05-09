# Changelog (History)

이 프로젝트의 주요 변경 사항을 기록합니다.

## [2026-05-09] - 초기 런칭 및 테마 적용

### Added
- 10개 카테고리 100선 프롬프트 데이터베이스 (`src/data/prompts.ts`) 생성.
- Gemini AI 기반 '프롬프트 리파이너' 기능 구현.
- 한국어, 영어, 일본어 다국어 지원 모듈 구축.
- 'Geometric Balance' 디자인 테마 적용 (글래스모피즘, 블루 액센트).
- Lucide React 아이콘 세트 적용.

## [2026-05-09] - 배포 환경 설정 및 문서화

### Added
- 프로젝트 유지보수를 위한 `README.md`, `PRD.md`, `CHANGELOG.md` 생성.
- Gemini API 연동을 위한 환경 변수(`process.env.GEMINI_API_KEY`) 설정 확인.

### Security
- API 키 보안을 위해 소스 코드 하드코딩 대신 환경 변수 주입 방식 유지.
- 퍼블리싱을 위한 환경 변수 가이드 제공.

### Modified
- `src/App.tsx`를 고도화된 UI/UX 구조로 전면 개편.
- `src/index.css`에 태일윈드 4 기반 커스텀 테마 정의 추가.

### Fixed
- 모바일 환경에서의 카드 레이아웃 깨짐 현상 수정.
- 다국어 전환 시 일부 텍스트 미반영 오류 수정.

---

## [이전 히스토리]
- 프로젝트 스캐폴딩 완료.
- 기본 의존성 설치 (`@google/genai`, `motion`, `lucide-react` 등).
