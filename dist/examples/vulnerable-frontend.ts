/**
 * Vibe-Guardian 테스트 파일 #3: 취약한 프론트엔드 코드
 * 클라이언트 사이드 보안 취약점들을 포함합니다.
 */

// 🚨 CRITICAL: 하드코딩된 API 키
const STRIPE_PUBLIC_KEY = 'pk_live_51234567890abcdefghijklmnop';  // 탐지 대상
const GOOGLE_MAPS_KEY = 'AIzaSyDaGmWKa4JsXZ-HjGw7ISLn_3namBGewQe';  // 탐지 대상
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB1234567890abcdefghijklmnopqrstuvwxyz',  // 탐지 대상
  authDomain: 'myapp.firebaseapp.com',
  projectId: 'myapp'
};

// 🚨 CRITICAL: DOM-based XSS
function displaySearchResults(keyword: string): void {
  // 탐지 대상: innerHTML에 사용자 입력 직접 삽입
  const container = document.getElementById('results');
  if (container) {
    container.innerHTML = `<h2>Results for: ${keyword}</h2>`;  // XSS 가능
  }
}

// 🚨 CRITICAL: eval() 사용
function parseUserInput(input: string): any {
  // 탐지 대상: eval()에 사용자 입력 전달
  try {
    return eval(input);
  } catch (e) {
    return null;
  }
}

// 🚨 WARNING: 로컬 스토리지에 민감 정보 저장
function saveUserSession(token: string, userData: any): void {
  // 탐지 대상: 토큰과 개인정보를 로컬 스토리지에 저장
  localStorage.setItem('auth_token', token);
  localStorage.setItem('user_data', JSON.stringify(userData));
  localStorage.setItem('credit_card', userData.creditCard);  // 더 위험
}

// 🚨 WARNING: postMessage 검증 없음
window.addEventListener('message', (event) => {
  // 탐지 대상: origin 검증 없이 메시지 수신
  const data = event.data;
  if (data.type === 'updateUser') {
    updateUser(data.payload);
  }
});

function updateUser(payload: any): void {
  console.log('Updating user:', payload);
}

// 🚨 CRITICAL: 사용자 입력을 URL로 리다이렉트
function redirectUser(target: string): void {
  // 탐지 대상: 사용자 입력을 URL로 사용
  window.location.href = target;
}

// 🚨 WARNING: 외부 라이브러리 무조건 로드
function loadAnalytics(): void {
  // 탐지 대상: 외부 스크립트 무조건 로드
  const script = document.createElement('script');
  script.src = 'https://analytics.example.com/track.js';
  document.head.appendChild(script);
}

// 🚨 INFO: 콘솔에 민감 정보 출력
function debugUserData(user: any): void {
  // 탐지 대상: 프로덕션에서 콘솔 로그
  console.log('User data:', user);
  console.log('Password hash:', user.passwordHash);
  console.log('API Key:', localStorage.getItem('api_key'));
}

// 🚨 WARNING: 폼 데이터 암호화 없이 전송
function submitForm(formData: any): Promise<Response> {
  // 탐지 대상: HTTP로 민감 데이터 전송 (HTTPS 아님)
  return fetch('http://api.example.com/submit', {  // HTTP 사용
    method: 'POST',
    body: JSON.stringify(formData),
    headers: {
      'Content-Type': 'application/json'
    }
  });
}

// 🚨 CRITICAL: 클라이언트 사이드 권한 체크
function checkAdminAccess(): boolean {
  // 탐지 대상: 클라이언트에서만 권한 체크 (우회 가능)
  const userRole = localStorage.getItem('user_role');
  return userRole === 'admin';
}

// 🚨 WARNING: 쿠키 조작 가능
function setUserRole(role: string): void {
  // 탐지 대상: 클라이언트에서 쿠키 설정
  document.cookie = `user_role=${role}; path=/`;
}

// 🚨 INFO: 에러 메시지에 스택 트레이스 노출
function handleError(error: Error): void {
  // 탐지 대상: 사용자에게 스택 트레이스 표시
  alert(`Error: ${error.message}\n\nStack: ${error.stack}`);
}

// 🚨 WARNING: WebSocket 검증 없음
function connectWebSocket(url: string): WebSocket {
  // 탐지 대상: 사용자 입력을 WebSocket URL로 사용
  const ws = new WebSocket(url);

  ws.onmessage = (event) => {
    // 탐지 대상: 메시지 검증 없이 실행
    const data = JSON.parse(event.data);
    if (data.action === 'navigate') {
      window.location.href = data.url;
    }
  };

  return ws;
}

// 🚨 CRITICAL: 파일 업로드 검증 없음
function uploadFile(file: File): Promise<Response> {
  // 탐지 대상: 파일 타입/크기 검증 없음
  const formData = new FormData();
  formData.append('file', file);

  return fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
}

export {
  STRIPE_PUBLIC_KEY,
  GOOGLE_MAPS_KEY,
  FIREBASE_CONFIG,
  displaySearchResults,
  parseUserInput,
  saveUserSession,
  redirectUser,
  checkAdminAccess
};
