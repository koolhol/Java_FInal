import { useNavigate } from "react-router-dom";

export default function StyleSelect() {
  const n = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>극장 스타일 선택</h2>

      <button onClick={() => n("/region")}>일반관</button><br /><br />
      <button onClick={() => n("/region")}>4DX</button>
    </div>
  );
}
