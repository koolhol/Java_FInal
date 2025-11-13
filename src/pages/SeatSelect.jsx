import { useState } from "react";
import { seats as initialSeats } from "../data/seats";
import { greedyRecommendSeats } from "../algorithms/greedyRecommendSeats";
import { useNavigate } from "react-router-dom";

export default function SeatSelect() {
  const n = useNavigate();

  const totalPeople =
    Number(localStorage.getItem("adult") || 0) +
    Number(localStorage.getItem("teen") || 0);

  const [seatState, setSeatState] = useState([...initialSeats]);

  const recommended = greedyRecommendSeats([...initialSeats], totalPeople);

  // 좌석 8x5
  const ROW = 5;
  const COL = 8;

  const toggleSeat = (idx) => {
    if (initialSeats[idx] === 1) return;

    const newSeats = [...seatState];

    // 선택 해제
    if (newSeats[idx] === 2) {
      newSeats[idx] = 0;
      setSeatState(newSeats);
      return;
    }

    const selectedCount = newSeats.filter((v) => v === 2).length;

    if (selectedCount >= totalPeople) {
      alert(`좌석은 ${totalPeople}개까지만 선택할 수 있습니다.`);
      return;
    }

    newSeats[idx] = 2;
    setSeatState(newSeats);
  };

  const isRecommended = (idx) => {
    return recommended.some((pair) => pair.includes(idx));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>좌석 선택</h2>
      <p>추천좌석(파란색) / 예약석(회색) / 선택좌석(초록색)</p>
      <p>총 인원: {totalPeople}명</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COL}, 60px)`,
          gap: "12px",
          marginTop: 30,
          justifyContent: "center"
        }}
      >
        {seatState.map((val, idx) => {
          const isReserved = initialSeats[idx] === 1;
          const isMySeat = val === 2;
          const isRec = isRecommended(idx);

          let color = "#ddd";

          if (isReserved) color = "#888";
          else if (isRec) color = "#5CC7FF";
          if (isMySeat) color = "#4CAF50";

          return (
            <div
              key={idx}
              onClick={() => toggleSeat(idx)}
              style={{
                width: 60,
                height: 60,
                backgroundColor: color,
                cursor: isReserved ? "not-allowed" : "pointer",
                borderRadius: 8,
                boxShadow: "0 0 4px rgba(0,0,0,0.3)"
              }}
            ></div>
          );
        })}
      </div>

      <button
        style={{ marginTop: 30, padding: "10px 20px", fontSize: 18 }}
        onClick={() => n("/done")}
      >
        예매 완료
      </button>
    </div>
  );
}
