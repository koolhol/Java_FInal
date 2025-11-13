import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

    // 기존 회원 목록 불러오기
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // 중복 아이디 체크
    const exist = users.some((u) => u.id === id);
    if (exist) {
      alert("이미 존재하는 아이디입니다.");
      return;
    }

    // 새 유저 추가
    const newUser = { realname, phone, id, pw };
    const updated = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updated));

    alert("회원가입이 완료되었습니다.");
    n("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>회원가입</h2>

      <input
        placeholder="이름"
        value={realname}
        onChange={(e) => setRealname(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />
      <input
        placeholder="전화번호"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />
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

      <button onClick={handleRegister}>회원가입</button>
      <br /><br />
      <button onClick={() => n("/")}>로그인 화면으로 돌아가기</button>
    </div>
  );
}
