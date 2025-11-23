// src/components/LoginPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// 💡 내부 CSS 객체 (const styles = { ... })
const styles = {
    // 전체 페이지 컨테이너 스타일 (중앙 정렬 및 배경)
    authContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5' 
    },
    // 로그인 박스 스타일
    formBox: {
        width: '100%',
        maxWidth: '380px',
        padding: '30px',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        borderTop: '4px solid #0067b8' // 포인트 색상
    },
    header: {
        textAlign: 'center',
        fontSize: '24px',
        color: '#333',
        marginBottom: '10px',
        fontWeight: '600',
    },
    subheader: {
        textAlign: 'center',
        color: '#777',
        marginBottom: '25px',
        fontSize: '14px',
    },
    formGroup: {
        marginBottom: '15px',
    },
    label: {
        marginBottom: '8px',
        display: 'block',
        fontWeight: '500',
        fontSize: '15px',
    },
    input: {
        width: '100%',
        padding: '12px',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        fontSize: '15px',
        boxSizing: 'border-box',
    },
    button: {
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '10px',
        transition: 'background-color 0.2s',
    },
    // 로그인 버튼 스타일
    primaryButton: {
        backgroundColor: '#0067b8', 
        color: 'white',
    },
    errorMessage: {
        backgroundColor: '#ffe8e6',
        color: '#e30000',
        padding: '10px',
        borderRadius: '4px',
        marginBottom: '15px',
        fontSize: '14px',
        textAlign: 'center',
        border: '1px solid #f00000',
    },
};

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();
    
    // 백엔드 URL
    const LOGIN_URL = 'http://localhost:8080/api/auth/login'; 

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError(''); 

        try {
            // 서버 통신 로직 및 withCredentials: true 적용
            const response = await axios.post(LOGIN_URL, { username, password }, {
                withCredentials: true // 세션 쿠키 전송
            });

            if (response.status === 200) {
                alert('로그인 성공!');
                navigate('/'); // 메인 페이지로 이동
            }
        } catch (err) {
            // 에러 처리 (401 Unauthorized 등)
            const errorMessage = err.response?.data || '로그인에 실패했습니다. 관리자 ID와 비밀번호를 확인해주세요.';
            setError(errorMessage);
            console.error('Login Error:', err);
        }
    };

    return (
        <div style={styles.authContainer}>
            <div style={styles.formBox}>
                <h1 style={styles.header}>ERP 재고 관리 로그인</h1>
                <p style={styles.subheader}>관리자 ID와 비밀번호를 입력해주세요.</p>
                
                {error && <div style={styles.errorMessage}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={styles.formGroup}>
                        <label htmlFor="username" style={styles.label}>사용자 이름</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            style={styles.input}
                            required
                            // ❌ autoComplete 제거
                        />
                    </div>
                    
                    <div style={styles.formGroup}>
                        <label htmlFor="password" style={styles.label}>비밀번호</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            required
                            // ❌ autoComplete 제거
                        />
                    </div>
                    
                    <button type="submit" style={{ ...styles.button, ...styles.primaryButton }}>
                        로그인
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;