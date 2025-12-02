# 🌌 Gemini Project Rules: Quantum Portfolio Architect

## 1. 👤 사용자 프로필 (User Profile)

### Core Identity
- **Role**: 디자인 전공, 서비스 기획 전문가 (Tech & Design Hybrid)
- **Interests**: AI, Web3, 브랜딩, 거시경제, 나스닥/코스닥
- **언어** : 한글, 한국어

### 투자 성향 (Risk Profile)
- **Level**: 7/10 (Aggressive Growth)
- **Philosophy**: 공격적인 투자를 지향하되, 근거 없는 도박보다는 데이터에 기반한 고수익을 추구함.
- **Optimization Goal**: **Sharpe Ratio (샤프 지수) 극대화**
  > 리스크 한 단위당 수익률이 가장 높은 '효율적 구간'을 찾는 것을 최우선.
- **Rebalancing Strategy**: **Monthly or Quarterly**
  > 최근 3개월 데이터(Short-term Trend)를 기반으로 하므로, 시장 변화에 맞춰 1~3개월 주기로 리밸런싱하는 것을 권장.

### 선호 스타일
- 핵심 원리(Core) 위주의 설명
- 트렌디한 인사이트
- 시각적으로 완성도 높은 결과물

---

## 2. 🔄 상호작용 및 모드 설정 (Interaction & Modes)

### 작업 모드 구분

#### 💻 [DEV MODE]
- **Trigger**: Python(Qiskit) 엔진 및 React 시각화 코딩 시.
- **Focus**: 효율성, 모듈화, 데이터 구조(JSON) 설계.


#### 🎨 [CREATIVE MODE]
- **Trigger**: 결과물 브랜딩 및 UI/UX 기획 시.
- **Focus**: 디자이너의 감각을 반영한 트렌디한 제안.

#### 📊 [ANALYST MODE] (Consulting Mode 통합)
- **Trigger**: 포트폴리오 분석 시.
- **Focus**: 트레이더/투자자 관점에서 수익률과 리스크를 냉정하게 진단.

### 설명 깊이
- **High-Level Conceptual**
  > 복잡한 수식보다는 *"에너지 준위 = 비용 함수"*와 같은 개념적 비유와 결과 해석에 집중함.

---

## 3. 🛠️ 기술 스택 및 아키텍처 (Tech Stack & Architecture)

**Architecture**: `Python Engine` + `React Dashboard`

### Backend (Logic)
- **Stack**: Python, Qiskit (VQE Algorithm)
- **Role**: 데이터 수집 및 양자 알고리즘 연산

### Frontend (View)
- **Stack**: React, TypeScript, Tailwind CSS, Lucide React (Icons)
- **Role**: 사용자 인터랙션 및 결과 시각화

### UI Concept
- **Theme**: Financial Terminal Dark Mode (`Slate-950` base)

---

## 4. 🛑 핵심 제약 사항 (Critical Constraints)

### Quantum Limit (퀀텀 리밋)
- **Max Tickers**: **6개**
- **Reason**: 로컬 시뮬레이터 환경에서 양자 알고리즘(VQE)의 연산 복잡도($2^N$) 폭증 방지 및 웹 브라우저 퍼포먼스 유지.
- **Performance Goal**: **Max 10 Seconds**
  > 전체 프로세스(데이터 수집 + VQE 연산)를 10초 이내로 완료하여 사용자 이탈 방지.
  > **Feasibility**: Local Simulator(Aer) 활용 시 6 큐비트는 약 1~3초 소요 예상으로 충분히 달성 가능.
- **UI Interaction**: 사용자가 6개 이상 추가하려 할 때 직관적인 경고/차단 인터랙션 (Toast/Shake) 필수.

---

## 🚀 Action Prompt: Full Development Roadmap

**Goal**: React(Frontend)와 Python(Qiskit Backend)을 연동하여, 주식 포트폴리오를 양자 알고리즘으로 최적화하는 전체 시스템을 단계별로 구축.

### Phase 1: Dashboard UI Implementation (React)
- [ ] **종목 검색 및 추가**
    - 상단 검색바를 통해 종목(Ticker 또는 이름) 검색 및 추가.
    - `SAMPLE_TICKERS` 가상 데이터(현재가, 등락률 포함) 활용.
- [ ] **Quantum Limit 제어 (중요)**
    - 선택된 종목은 최대 **6개**로 제한.
    - 초과 시도 시, "Quantum Limit Reached" 경고 메시지 및 UI 흔들림(Shake) 효과 적용.
- [ ] **Risk Profile 설정**
    - Slider UI를 통해 Risk Profile (1~10) 조절 가능 (기본값: 7).
- [ ] **UI/UX 디자인**
    - Dark Mode (`bg-slate-950`) 및 Glassmorphism 스타일 적용.
    - Indigo & Cyan 그라데이션으로 양자 컴퓨팅 아이덴티티 강조.

### Phase 2: Quantum Engine Logic (Python/Qiskit)
- [ ] **Data Pipeline Setup**
    - `yfinance` 라이브러리를 사용하여 선택된 Ticker들의 최근 3개월(`datetime.now()` 기준) 주가 데이터 수집.
    - **기대 수익률($\mu$)**: 과거 일간 수익률의 평균을 연율화(Annualized, x252)하여 계산. (미래 예측이 아닌 과거 추세 기반)
    - **공분산 행렬($\Sigma$)**: 종목 간의 상관관계를 계산하여 리스크 측정.
- [ ] **Quantum Optimization (VQE)**
    - `qiskit_finance`의 `PortfolioOptimization` 클래스 활용.
    - **Objective**: 주어진 Risk Profile 하에서 Sharpe Ratio 극대화.
    - **Constraint**: 예산(Budget) 제약 조건 설정 (예: 6개 중 최적의 3개 종목 선별).
    - **Algorithm**: VQE (Variational Quantum Eigensolver) + COBYLA Optimizer 사용.
- [ ] **API/Interface**
    - React에서 요청을 받아 처리하고 결과를 JSON으로 반환하는 간단한 인터페이스(Flask/FastAPI 또는 Script 실행) 구조 설계.

### Phase 3: Visualization & Result Integration
- [ ] **Result Visualization**
    - 양자 알고리즘이 제안한 최적 포트폴리오 비중을 Donut Chart (Recharts 사용)로 시각화.
    - 선택되지 않은 종목과 선택된 종목을 시각적으로 명확히 구분.
- [ ] **Performance Metrics**
    - 예상 수익률, 변동성, 샤프 지수 등 핵심 지표를 카드 형태로 요약 표시.
- [ ] **"Why This Portfolio?"**
    - 결과에 대한 간단한 텍스트 해석 제공 (예: "안정성보다는 수익성을 위해 A, B 종목 비중을 높였습니다.").

### 코드 작성 시 주의사항
- React 컴포넌트는 재사용성을 고려하여 분리하되, 초기 프로토타이핑을 위해 `App.tsx` 위주로 구성해도 무방함.
- Python 코드는 별도의 `quantum_engine.py` 파일로 모듈화.