import { useState } from "react";
import { seats as initialSeats } from "../data/seats";
import { greedyRecommendSeats } from "../algorithms/greedyRecommendSeats";
import { useNavigate } from "react-router-dom";
import "./SeatSelect.css";

export default function SeatSelect() {
  const n = useNavigate();

  const totalPeople =
    Number(localStorage.getItem("adult") || 0) +
    Number(localStorage.getItem("teen") || 0);

  const [seatState, setSeatState] = useState([...initialSeats]);

  const recommended = greedyRecommendSeats([...initialSeats], totalPeople);

  const ROW = 5;
  const COL = 8;

  const toggleSeat = (idx) => {
    if (initialSeats[idx] === 1) return;

    const newSeats = [...seatState];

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
    <div className="page seat-page">
      {/* 상단 헤더 */}
      <header className="page-header">
        <h2 className="page-title">좌석 선택</h2>
        <p className="page-subtitle">
          추천좌석(파랑) / 예약석(회색) / 선택좌석(초록)
        </p>
      </header>

      {/* 본문 */}
      <main className="page-main">
        <section className="page-left">
          {/* 스크린 바 */}
          <div className="screen-bar">SCREEN</div>

          {/* 안내 문구 */}
          <p className="seat-info-text">
            좌석을 클릭하여 인원 수에 맞게 선택해 주세요.
          </p>
          <p className="seat-total-text">총 인원: {totalPeople}명</p>

          {/* 좌석 격자 */}
          <div
            className="seat-grid"
            style={{ gridTemplateColumns: `repeat(${COL}, 34px)` }}
          >
            {seatState.map((val, idx) => {
              const isReserved = initialSeats[idx] === 1;
              const isMySeat = val === 2;
              const isRec = isRecommended(idx);

              let seatClass = "seat";

              if (isReserved) {
                seatClass += " seat-reserved";
              } else if (isMySeat) {
                seatClass += " seat-selected";
              } else if (isRec) {
                seatClass += " seat-recommend";
              }

              return (
                <div
                  key={idx}
                  className={seatClass}
                  onClick={() => toggleSeat(idx)}
                ></div>
              );
            })}
          </div>

          {/* 범례 */}
          <div className="seat-legend">
            <span className="legend-item">
              <span className="legend-box legend-recommend" /> 추천좌석
            </span>
            <span className="legend-item">
              <span className="legend-box legend-selected" /> 선택좌석
            </span>
            <span className="legend-item">
              <span className="legend-box legend-reserved" /> 예약좌석
            </span>
          </div>

          {/* 예매 완료 버튼 */}
          <button
            className="btn btn-primary seat-submit-btn"
            onClick={() => n("/done")}
          >
            예매 완료
          </button>
        </section>

        {/* 오른쪽: 나중에 요약 넣을 자리 */}
        {/* <aside className="page-right"></aside> */}
      </main>
    </div>
  );
}
