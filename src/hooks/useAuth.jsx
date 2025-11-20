// src/hooks/useAuth.js (세션 기반 인증에 맞게 수정 및 상태 관리 추가)

import { useState, useContext, createContext } from 'react';

// Context 생성 (AuthContext.Provider가 제공할 값의 구조)
const AuthContext = createContext(null);

// 1. AuthProvider 컴포넌트: 전역 상태 관리 및 제공
export const AuthProvider = ({ children }) => {
    
    // 로컬 저장소에서 초기 인증 상태 (세션이 끊어져도 상태를 유지하기 위함)
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem('isLoggedIn')
    );
    const [user, setUser] = useState(localStorage.getItem('username') || null);

    // 로그인 성공 처리 함수
    const loginSuccess = (username) => {
        setIsAuthenticated(true);
        setUser(username);
        // 세션 쿠키(JSESSIONID)는 자동으로 저장되므로, 
        // 로컬 저장소에는 로그인 상태 유지를 위한 플래그만 저장합니다.
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
    };

    // 로그아웃 처리 함수
    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        // 참고: 백엔드에 로그아웃 API가 있다면 여기서 호출해야 합니다.
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, loginSuccess, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// 2. useAuth 훅: 컴포넌트에서 상태를 쉽게 사용할 수 있게 함
export const useAuth = () => useContext(AuthContext);