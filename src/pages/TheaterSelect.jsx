import { useNavigate } from "react-router-dom";

export default function TheaterSelect() {
  const n = useNavigate();

  const selectBrand = (brand) => {
    localStorage.setItem("brand", brand);
    n("/style");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>극장 브랜드 선택</h2>

      <button onClick={() => selectBrand("CGV")}>CGV</button><br /><br />
      <button onClick={() => selectBrand("롯데")}>롯데시네마</button>
    </div>
  );
}
