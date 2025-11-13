import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PeopleSelect() {
  const n = useNavigate();
  const [adult, setAdult] = useState(0);
  const [teen, setTeen] = useState(0);

  const handleNext = () => {
    const total = adult + teen;
    if (total === 0) return alert("최소 1명 이상 선택해주세요.");

    localStorage.setItem("adult", adult);
    localStorage.setItem("teen", teen);

    n("/seat");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>인원 선택</h2>

      <p>성인</p>
      <select onChange={(e) => setAdult(Number(e.target.value))}>
        {[...Array(11)].map((_, v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <p>청소년</p>
      <select onChange={(e) => setTeen(Number(e.target.value))}>
        {[...Array(11)].map((_, v) => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>

      <br /><br />
      <button onClick={handleNext}>좌석 선택</button>
    </div>
  );
}
