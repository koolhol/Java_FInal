import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const n = useNavigate();

  const [realname, setRealname] = useState("");
  const [phone, setPhone] = useState("");
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  const handleRegister = () => {
    if (!realname || !phone || !id || !pw) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const exist = users.some((u) => u.id === id);
    if (exist) {
      alert("이미 존재하는 아이디입니다.");
      return;
    }

    const newUser = { realname, phone, id, pw };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    alert("회원가입이 완료되었습니다.");
    n("/");
  };

  return (
    <div className="page register-page">
      <div className="register-main">
        <div className="form-box">
          <h2 className="form-title">회원가입</h2>

          {/* 이름 */}
          <div className="form-row">
            <label className="label">이름</label>
            <input
              className="input"
              placeholder="이름"
              value={realname}
              onChange={(e) => setRealname(e.target.value)}
            />
          </div>

          {/* 전화번호 */}
          <div className="form-row">
            <label className="label">전화번호</label>
            <input
              className="input"
              placeholder="전화번호"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {/* 아이디 */}
          <div className="form-row">
            <label className="label">아이디</label>
            <input
              className="input"
              placeholder="아이디"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          {/* 비밀번호 */}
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

          {/* 버튼 */}
          <div className="btn-group">
            <button
              className="btn btn-primary btn-block"
              onClick={handleRegister}
            >
              회원가입
            </button>

            <button
              className="btn btn-secondary btn-block"
              onClick={() => n("/")}
            >
              로그인 화면으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
