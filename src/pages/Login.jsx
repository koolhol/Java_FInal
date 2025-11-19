import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const n = useNavigate();

  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  const handleLogin = (e) => {
    if (e) e.preventDefault(); // 폼 제출 기본 동작 방지

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u) => u.id === id && u.pw === pw);

    if (!user) {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    alert(`${user.realname}님 환영합니다!`);
    n("/home");
  };

  return (
    <div className="page login-page">
      <div className="login-main">
        <div className="form-box">

          <h2 className="form-title">로그인</h2>

          {/* ✔ form 추가 (Enter로 로그인 가능) */}
          <form onSubmit={handleLogin}>

            {/* 아이디 입력 */}
            <div className="form-row">
              <label className="label">아이디</label>
              <input
                className="input"
                placeholder="아이디"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            {/* 비밀번호 입력 */}
            <div className="form-row">
              <label className="label">비밀번호</label>
              <input
                className="input"
                placeholder="비밀번호"
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
              />
            </div>

            {/* 버튼들 */}
            <div className="btn-group">
              {/* ✔ type="submit" 버튼이면 자동으로 Enter 동작 */}
              <button type="submit" className="btn btn-primary btn-block">
                로그인
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-block"
                onClick={() => n("/register")}
              >
                회원가입
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
