// src/components/LoginPage.jsx (파일명은 LoginPage.jsx로 대소문자 통일 권장)

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError(''); 

        // 백엔드 로그인 API 엔드포인트 (Spring Security 설정 후 사용)
        const LOGIN_URL = 'http://localhost:8080/api/auth/login'; 

        try {
            const response = await fetch(LOGIN_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('accessToken', data.token); 
                alert('로그인 성공!');
                navigate('/'); // 메인 페이지로 이동
            } else {
                const errorData = await response.json();
                setError(errorData.message || '로그인에 실패했습니다. 사용자명과 비밀번호를 확인해주세요.');
            }
        } catch (err) {
            setError('서버 연결 중 오류가 발생했습니다.');
            console.error('Login Error:', err);
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.header}>로그인</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                
                {error && <p style={styles.error}>{error}</p>}

                <div style={styles.inputGroup}>
                    <label htmlFor="username" style={styles.label}>사용자 이름:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label htmlFor="password" style={styles.label}>비밀번호:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                {/* 1. 로그인 버튼 */}
                <button type="submit" style={styles.button}>로그인</button>
                
                {/* 2. 회원가입 버튼 */}
                <button 
                    type="button" 
                    onClick={() => navigate('/register')} 
                    style={{...styles.button, backgroundColor: '#6c757d', marginTop: '10px'}}
                >
                    회원가입
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    header: { textAlign: 'center', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column' },
    inputGroup: { marginBottom: '15px' },
    label: { marginBottom: '5px', display: 'block', fontWeight: 'bold' },
    input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
    button: { padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' },
    error: { color: 'red', textAlign: 'center', marginBottom: '10px', backgroundColor: '#fdd', padding: '10px', borderRadius: '4px' }
};

export default LoginPage;