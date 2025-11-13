import { useNavigate } from "react-router-dom";

export default function DateSelect() {
  const n = useNavigate();

  const select = (d) => {
    localStorage.setItem("date", d);
    n("/time");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>날짜 선택</h2>

      <button onClick={() => select("11월 20일")}>11월 20일</button><br/><br/>
      <button onClick={() => select("11월 21일")}>11월 21일</button><br/><br/>
      <button onClick={() => select("11월 22일")}>11월 22일</button>
    </div>
  );
}
