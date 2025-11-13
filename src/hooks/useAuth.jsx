// src/hooks/useAuth.js

export const useAuth = () => {
    // 1. Local Storage에서 토큰(accessToken)이 있는지 확인합니다.
    const token = localStorage.getItem('accessToken');
    
    // 2. 토큰이 존재하면 true (인증됨), 없으면 false (인증 안 됨) 반환
    return { isAuthenticated: !!token };
};