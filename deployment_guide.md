# 🚀 Quantum Portfolio Architect 배포 가이드

이 문서는 로컬에서 개발된 **Quantum Portfolio Architect** 애플리케이션을 다른 사람들이 사용할 수 있도록 인터넷에 배포하는 방법을 설명합니다.

단순히 "배포"하는 것을 넘어, 안정적이고 안전하게 운영하기 위해 필요한 준비 사항들이 이미 코드베이스에 적용되었습니다.

## 📋 사전 준비 완료 사항 (이미 적용됨)

제가 귀하의 코드베이스에 다음 변경 사항들을 이미 적용했습니다:

1.  **Backend (`backend/`)**
    *   `requirements.txt`: 서버가 필요한 파이썬 라이브러리 목록을 생성했습니다.
    *   `Procfile`: 클라우드 플랫폼(Render, Heroku 등)이 앱을 실행하는 방법을 알 수 있도록 파일을 추가했습니다 (`gunicorn` 사용).
    *   `app.py`: `PORT`와 `DEBUG` 설정을 환경 변수에서 읽어오도록 수정하여, 서버 환경에 맞게 동작하도록 했습니다.

2.  **Frontend (`frontend/`)**
    *   `src/api/client.ts`: API 주소를 하드코딩(`localhost:5000`)하지 않고, `VITE_API_URL` 환경 변수를 사용하도록 수정했습니다.

---

## 🌍 배포 방법 (추천: Render + Vercel)

가장 쉽고 무료로 시작할 수 있는 조합인 **Render (백엔드)**와 **Vercel (프론트엔드)**을 추천합니다.

### 1단계: 백엔드 배포 (Render)

1.  [Render.com](https://render.com)에 가입하고 로그인합니다.
2.  **New +** 버튼을 누르고 **Web Service**를 선택합니다.
3.  GitHub 레포지토리를 연결합니다.
4.  설정 화면에서 다음 내용을 입력합니다:
    *   **Name**: `quantum-backend` (원하는 이름)
    *   **Root Directory**: `backend` (중요! 백엔드 코드가 이 폴더 안에 있기 때문입니다)
    *   **Runtime**: `Python 3`
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `gunicorn app:app`
5.  **Create Web Service**를 클릭합니다.
6.  배포가 완료되면 상단에 `https://quantum-backend.onrender.com` 같은 **URL**이 생성됩니다. 이 주소를 복사해 두세요.

### 2단계: 프론트엔드 배포 (Vercel)

1.  [Vercel.com](https://vercel.com)에 가입하고 로그인합니다.
2.  **Add New...** -> **Project**를 선택합니다.
3.  GitHub 레포지토리를 연결하고 `Import`를 누릅니다.
4.  **Configure Project** 화면에서:
    *   **Framework Preset**: `Vite` (자동으로 감지될 것입니다)
    *   **Root Directory**: `Edit`을 누르고 `frontend`를 선택합니다.
    *   **Environment Variables**:
        *   Key: `VITE_API_URL`
        *   Value: `https://quantum-backend.onrender.com/api` (1단계에서 복사한 백엔드 주소 뒤에 `/api`를 붙이세요)
5.  **Deploy**를 클릭합니다.
6.  잠시 후 배포가 완료되면 `https://your-project.vercel.app` 같은 주소로 접속할 수 있습니다.

---

## ⚠️ 중요 고려 사항 (운영 시 주의점)

### 1. CORS (Cross-Origin Resource Sharing)
현재 백엔드는 `CORS(app)`으로 모든 도메인에서의 요청을 허용하고 있습니다.
*   **보안 강화**: 실제 운영 시에는 `app.py`에서 프론트엔드 도메인(예: `https://your-project.vercel.app`)만 허용하도록 수정하는 것이 좋습니다.
    ```python
    CORS(app, resources={r"/api/*": {"origins": ["https://your-project.vercel.app"]}})
    ```

### 2. Yahoo Finance API 제한
이 앱은 `yfinance` 라이브러리를 통해 Yahoo Finance의 무료 데이터를 사용합니다.
*   **제한**: 너무 많은 사람이 동시에 검색하거나 최적화를 요청하면 Yahoo 측에서 IP를 차단할 수 있습니다.
*   **해결책**: 상용 서비스로 발전시키려면 Alpha Vantage, IEX Cloud 같은 유료 데이터 API로 교체하거나, 데이터를 캐싱(Caching)하는 기능을 추가해야 합니다.

### 3. 양자 컴퓨터 시뮬레이션
현재 코드는 `NumPyMinimumEigensolver` (고전적 방식) 또는 `AerSampler` (로컬 시뮬레이터)를 사용합니다.
*   실제 양자 컴퓨터(IBM Quantum)를 사용하려면 IBM Quantum Token이 필요하며, 이는 환경 변수로 안전하게 관리해야 합니다.

### 4. 데이터베이스 부재
현재 포트폴리오 저장 기능이 없습니다. 사용자가 페이지를 새로고침하면 데이터가 사라집니다.
*   사용자별로 포트폴리오를 저장하게 하려면 **PostgreSQL**이나 **MongoDB** 같은 데이터베이스 연동이 필요합니다.

---

이제 이 가이드를 따라 배포를 진행해보세요! 추가적인 도움이 필요하면 언제든 말씀해 주세요.
