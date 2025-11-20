// src/components/AuthGuard.jsx (최종 복구 및 404 에러 해결)

import React, { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';

// 💡 백엔드에 /api/auth/check가 404를 반환했으므로, 
// 인증된 사용자만 접근할 수 있는 '/api/stock' 경로를 대신 사용합니다.
const AUTH_CHECK_URL = 'http://localhost:8080/api/stock'; 

function AuthGuard() {
    // 0: 로딩 중, 1: 인증됨(접근 허용), 2: 미인증(리디렉션)
    const [authStatus, setAuthStatus] = useState(0); 

    useEffect(() => {
        const checkAuth = async () => {
            try {
                // 브라우저가 JSESSIONID 쿠키를 자동으로 실어 보냅니다.
                // Spring Security가 쿠키를 확인하고, 유효하면 200 OK를 반환합니다.
                await axios.get(AUTH_CHECK_URL, {
                    withCredentials: true
                });
                setAuthStatus(1); // 인증 성공 (접근 허용)
            } catch (error) {
                // 401 Unauthorized 또는 기타 오류 발생 시
                setAuthStatus(2); // 인증 실패 (로그인 페이지로 이동)
            }
        };

        checkAuth();
        
        // cleanup 함수: 컴포넌트 언마운트 시 발생할 수 있는 상태 업데이트 오류를 방지
        return () => {
            // 이 컴포넌트가 언마운트되는 경우를 대비한 cleanup 로직 (필요 시 추가)
        };
    }, []); // 빈 배열: 최초 마운트 시 한 번만 실행

    // 인증 확인 중일 때
    if (authStatus === 0) {
        return <div>인증 확인 중...</div>; 
    }

    // 인증이 확인된 경우 (1) -> 보호된 자식 경로를 렌더링
    if (authStatus === 1) {
        return <Outlet />;
    }

    // 미인증 상태인 경우 (2) -> 로그인 페이지로 강제 리디렉션
    // replace를 사용하여 뒤로 가기 버튼을 눌러 로그인 페이지로 돌아가지 않게 합니다.
    return <Navigate to="/login" replace />;
}

export default AuthGuard;