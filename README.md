# Pro Prompt Library & Refiner

비즈니스와 일상 업무의 효율을 극대화하기 위한 전문적인 프롬프트 라이브러리 및 AI 프롬프트 강화 도구입니다.

## 🚀 주요 기능

- **100선 프롬프트 라이브러리**: 보고서, 마케팅, HR, IT 등 10개 직무/분야별로 최적화된 100개의 고품질 프롬프트를 제공합니다.
- **AI 프롬프트 리파이너**: 사용자의 간단한 요청사항을 Gemini AI(Gemini 3 Flash)를 통해 구조적이고 전문적인 프롬프트로 강화합니다.
- **다국어 지원**: 한국어, 영어, 일본어를 지원하여 글로벌 환경에서도 활용 가능합니다.
- **다크 테마 디자인**: 'Geometric Balance' 디자인 컨셉이 적용된 세련된 다크 모드 인터페이스를 제공합니다.
- **원클릭 복사**: 모든 프롬프트는 즉시 복사하여 사용할 수 있도록 설계되었습니다.

## 🛠 기술 스택

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion (motion/react)
- **Icons**: Lucide React
- **AI**: Google Generative AI (Gemini 3 Flash)
- **Theme**: Geometric Balance (Custom Glassmorphism + Radial Grid)

## 📁 프로젝트 구조

```
/
├── src/
│   ├── data/
│   │   └── prompts.ts    # 100선 프롬프트 데이터 라이브러리
│   ├── App.tsx           # 메인 애플리케이션 컴포넌트 (UI/기능 로직)
│   ├── index.css         # 테마 및 전역 스타일 (Geometric Balance)
│   └── main.tsx          # 엔트리 포인트
├── metadata.json         # 앱 메타데이터
└── package.json          # 의존성 관리
```

## ⚙️ 설정 방법

1. **API Key 설정**:
   - Google AI Studio의 Secrets 패널에서 `GEMINI_API_KEY`를 설정해야 AI 리파이너 기능이 작동합니다.

2. **로컬 실행**:
   ```bash
   npm install
   npm run dev
   ```

## 📝 관리 및 유지보수

본 프로젝트는 노가다헌터(NogadaHunter) 및 AI 프롬프트 연구소의 연구 자료를 바탕으로 제작되었습니다.
- **개발자**: 정진일 (Jung Jin-il)
- **연락처**: yuneshweaein@gmail.com
- **웹사이트**: aihunter.dothome.co.kr
