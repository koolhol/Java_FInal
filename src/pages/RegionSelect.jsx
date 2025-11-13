import { useNavigate } from "react-router-dom";

export default function RegionSelect() {
  const n = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>지역 선택</h2>

      <button onClick={() => n("/cinema")}>경남 진주시</button>
    </div>
  );
}
