// js/nav.js
export function setupNavbar() {
  const loginBtn = document.getElementById('login-btn');
  if (!loginBtn) {
    console.error('login-btn을 찾을 수 없음');
    return;
  }

  // 현재 로그인 상태 체크
  function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    loginBtn.textContent = isLoggedIn ? '로그아웃' : '로그인';
    return isLoggedIn;
  }

  let isLoggedIn = checkLogin();

  loginBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
      // 로그인 페이지로 이동
      window.location.href = './html/login.html';
    } else {
      // 로그아웃 처리
      localStorage.removeItem('isLoggedIn');
      isLoggedIn = false;
      checkLogin();
    }
  });

  // 뒤로가기/캐시 시 버튼 상태 갱신
  window.addEventListener('pageshow', () => {
    isLoggedIn = checkLogin();
  });
}
