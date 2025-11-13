// src/components/RegisterPage.jsx (새 파일)

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // 백엔드 회원가입 API 엔드포인트 (Spring Security 설정 후 사용)
        const REGISTER_URL = 'http://localhost:8080/api/auth/register'; 

        try {
            const response = await fetch(REGISTER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                setSuccess('회원가입에 성공했습니다! 2초 뒤 로그인 페이지로 이동합니다.');
                // 성공 후 2초 뒤 로그인 페이지로 자동 이동
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                const errorData = await response.json();
                setError(errorData.message || '회원가입에 실패했습니다. 관리자에게 문의하세요.');
            }
        } catch (err) {
            setError('서버 연결 중 오류가 발생했습니다.');
            console.error('Registration Error:', err);
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.header}>회원가입</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                
                {error && <p style={styles.error}>{error}</p>}
                {success && <p style={styles.success}>{success}</p>}

                <div style={styles.inputGroup}>
                    <label htmlFor="reg-username" style={styles.label}>사용자 이름:</label>
                    <input
                        type="text"
                        id="reg-username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label htmlFor="reg-password" style={styles.label}>비밀번호:</label>
                    <input
                        type="password"
                        id="reg-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={styles.input}
                    />
                </div>
                <button type="submit" style={{...styles.button, backgroundColor: '#28a745'}}>회원가입</button>
                <button 
                    type="button" 
                    onClick={() => navigate('/login')} 
                    style={{...styles.button, backgroundColor: '#6c757d', marginTop: '10px'}}
                >
                    로그인 페이지로 돌아가기
                </button>
            </form>
        </div>
    );
}

const styles = {
    // (LoginPage 스타일을 재사용)
    container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    header: { textAlign: 'center', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column' },
    inputGroup: { marginBottom: '15px' },
    label: { marginBottom: '5px', display: 'block', fontWeight: 'bold' },
    input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
    button: { padding: '10px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' },
    error: { color: 'red', textAlign: 'center', marginBottom: '10px', backgroundColor: '#fdd', padding: '10px', borderRadius: '4px' },
    success: { color: 'green', textAlign: 'center', marginBottom: '10px', backgroundColor: '#ddf', padding: '10px', borderRadius: '4px' }
};

export default RegisterPage;