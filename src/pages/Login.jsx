import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const n = useNavigate();

  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  const handleLogin = () => {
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
    <div style={{ padding: 20 }}>
      <h2>로그인</h2>

      <input
        placeholder="아이디"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />
      <input
        placeholder="비밀번호"
        value={pw}
        type="password"
        onChange={(e) => setPw(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <button onClick={handleLogin}>로그인</button>

      <br /><br />
      <button onClick={() => n("/register")}>회원가입</button>
    </div>
  );
}
