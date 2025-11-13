// src/components/AuthGuard.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // 위에 만든 훅 임포트

// 이 컴포넌트는 자식 컴포넌트를 보호하는 역할을 합니다.
function AuthGuard() {
    // 1. 인증 상태 확인
    const { isAuthenticated } = useAuth();

    // 2. 인증이 되었다면: 요청된 페이지(자식 컴포넌트)를 그대로 보여줌
    if (isAuthenticated) {
        return <Outlet />;
    } 
    
    // 3. 인증이 안 되었다면: '/login' 경로로 강제 이동
    // replace={true}는 뒤로 가기 버튼으로 다시 이 페이지에 접근하는 것을 막습니다.
    return <Navigate to="/login" replace />;
}

export default AuthGuard;