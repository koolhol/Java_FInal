// src/App.jsx (최종 코드)

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './components/Loginpage.jsx'; // 파일명 'LoginPage.jsx'로 가정
import RegisterPage from './components/RegisterPage.jsx'; // components 폴더에서 가져옴
import StockManagementPage from './pages/StockManagementPage.jsx'; // pages 폴더에서 가져옴
import AuthGuard from './components/AuthGuard.jsx'; // components 폴더에서 가져옴
// 참고: useAuth.js 파일은 src/hooks/useAuth.js에 있어야 합니다.

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. 로그인 경로는 보호 없이 바로 접근 가능 */}
        <Route path="/login" element={<LoginPage />} /> 
        
        {/* 2. 회원가입 경로는 보호 없이 바로 접근 가능 */}
        <Route path="/register" element={<RegisterPage />} /> 
        
        {/* 3. 보호된 경로 그룹: AuthGuard를 통과해야 접근 가능 */}
        <Route element={<AuthGuard />}>
            {/* "/" (메인 경로)로 접근 시, AuthGuard가 로그인 여부를 판단하여 처리 */}
            <Route path="/" element={<StockManagementPage />} /> 
        </Route>
      </Routes>
    </Router>
  );
}

export default App;