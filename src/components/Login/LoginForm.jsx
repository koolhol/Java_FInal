import React, { useState } from 'react';
import { login } from '../api/authService';
import "../App.css"; // App.css에 스타일이 있다고 가정

const LoginForm = ({ onLoginSuccess }) => {
    // ✅ ID와 비밀번호 상태 모두 필요
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // 1. 유효성 검사 (ID/PW 모두 입력되었는지)
        if (id.trim() === '' || password.trim() === '') {
            setError('ID와 비밀번호를 모두 입력해주세요.');
            return;
        }

        // 2. 인증 서비스 호출 (ID와 PW를 모두 전달)
        const success = login(id, password); 

        if (success) {
            // 3. 로그인 성공 시
            onLoginSuccess(id); // 로그인 성공 시 ID를 사용자 이름으로 전달
        } else {
            // 4. 인증 실패 시 에러 메시지
            setError('ID 또는 비밀번호가 올바르지 않습니다.'); 
        }
    };

    return (
        <div className="auth-container">
            <div className="login-box">
                <h1 className="login-header">ERP 재고 관리 로그인</h1>
                <p className="login-subheader">관리자 ID와 비밀번호를 입력해주세요.</p>
                
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    {/* ID 입력 필드 */}
                    <div className="form-group">
                        <label htmlFor="id">관리자 ID</label>
                        <input
                            type="text"
                            id="id"
                            value={id}
                            onChange={(e) => setId(e.target.value)}
                            className="input-field"
                            required
                        />
                    </div>
                    
                    {/* ✅ 비밀번호 입력 필드 */}
                    <div className="form-group">
                        <label htmlFor="password">비밀번호</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input-field"
                            required
                        />
                    </div>
                    
                    <button type="submit" className="login-button">
                        로그인
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;