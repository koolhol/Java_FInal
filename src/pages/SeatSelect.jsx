import { useState } from "react";
import { seats as initialSeats } from "../data/seats";
import { greedyRecommendSeats } from "../algorithms/greedyRecommendSeats";
import { useNavigate } from "react-router-dom";
import "./SeatSelect.css";

// 선택 정보 읽기 (인원 수 등)
function readSelectedInfo() {
  const movie = localStorage.getItem("movie") || "";
  const date = localStorage.getItem("date") || "";
  const time = localStorage.getItem("time") || "";
  const adult = Number(localStorage.getItem("adult") || 0);
  const teen = Number(localStorage.getItem("teen") || 0);
  const total = adult + teen;

  const seatRaw = localStorage.getItem("selectedSeats") || "[]";
  let seatsText = "";

  try {
    const seatIdxList = JSON.parse(seatRaw);

    if (Array.isArray(seatIdxList) && seatIdxList.length > 0) {
      const COL = 8;
      const labels = seatIdxList.map((idx) => {
        const row = Math.floor(idx / COL) + 1;
        const col = (idx % COL) + 1;
        return `${row}열 ${col}번`;
      });
      seatsText = labels.join(", ");
    }
  } catch {
    // 파싱 실패 시 무시
  }

  return { movie, date, time, adult, teen, total, seatsText };
}

export default function SeatSelect() {
  const n = useNavigate();

  const [seatState, setSeatState] = useState([...initialSeats]);
  const info = readSelectedInfo();
  const totalPeople = info.total;

  // 추천 좌석 계산 (기능 유지)
  const recommended = greedyRecommendSeats([...initialSeats], totalPeople);

  const ROW = 5;
  const COL = 8;

  const toggleSeat = (idx) => {
    // 이미 예약된 좌석(1)은 클릭 불가
    if (initialSeats[idx] === 1) return;

    const newSeats = [...seatState];

    // 이미 내가 선택한 좌석(2)면 해제
    if (newSeats[idx] === 2) {
      newSeats[idx] = 0;
      setSeatState(newSeats);
      return;
    }

    // 선택 개수 제한
    const selectedCount = newSeats.filter((v) => v === 2).length;
    if (selectedCount >= totalPeople) {
      alert(`좌석은 ${totalPeople}개까지만 선택할 수 있습니다.`);
      return;
    }

    newSeats[idx] = 2;
    setSeatState(newSeats);
  };

  const isRecommended = (idx) => recommended.some((pair) => pair.includes(idx));

  const handleDone = () => {
    const selectedIdxList = seatState
      .map((v, idx) => (v === 2 ? idx : -1))
      .filter((v) => v !== -1);

    if (selectedIdxList.length !== totalPeople) {
      alert(`좌석을 ${totalPeople}개 선택해야 합니다.`);
      return;
    }

    // 선택 좌석을 로컬스토리지에 저장 (기능 유지)
    localStorage.setItem("selectedSeats", JSON.stringify(selectedIdxList));
    n("/done");
  };

  const handleCancel = () => {
    // 예매 정보 초기화 (기능 유지)
    localStorage.removeItem("movie");
    localStorage.removeItem("date");
    localStorage.removeItem("time");
    localStorage.removeItem("adult");
    localStorage.removeItem("teen");
    localStorage.removeItem("selectedSeats");

    n("/home");
  };

  return (
    <div className="page seat-page">
      {/* 상단 타이틀 영역 */}
      <header className="page-header seat-header">
        <h2 className="page-title">좌석 선택</h2>
        <p className="seat-subtitle">
          추천좌석(파랑) / 예약석(회색) / 선택좌석(초록)
        </p>
        <p className="seat-guide">
          좌석을 클릭하여 인원 수에 맞게 선택해 주세요.
        </p>
        <p className="seat-total">
          총 인원: <strong>{totalPeople}</strong>명
        </p>
      </header>

      <main className="page-main seat-main">
        {/* 스크린 바 */}
        <div className="seat-screen">
          <span>SCREEN</span>
        </div>

        {/* 좌석 그리드 */}
        <div
          className="seat-grid"
          style={{ gridTemplateColumns: `repeat(${COL}, 36px)` }}
        >
          {seatState.map((val, idx) => {
            const isReserved = initialSeats[idx] === 1;
            const isMySeat = val === 2;
            const isRec = isRecommended(idx);

            let color = "#e5e7eb"; // 기본 좌석색 (밝은 회색)

            if (isReserved) color = "#4b5563"; // 예약석
            else if (isRec) color = "#3b82f6"; // 추천좌석 (파랑)
            if (isMySeat) color = "#22c55e"; // 내가 선택한 좌석 (초록)

            return (
              <div
                key={idx}
                className="seat-box"
                onClick={() => toggleSeat(idx)}
                style={{
                  backgroundColor: color,
                  cursor: isReserved ? "not-allowed" : "pointer",
                }}
              />
            );
          })}
        </div>

        {/* 좌석 범례 */}
        <div className="seat-legend-row">
          <div className="seat-legend-item">
            <span className="legend-square legend-recommend" />
            <span>추천좌석</span>
          </div>
          <div className="seat-legend-item">
            <span className="legend-square legend-selected" />
            <span>선택좌석</span>
          </div>
          <div className="seat-legend-item">
            <span className="legend-square legend-reserved" />
            <span>예약좌석</span>
          </div>
        </div>

        {/* 버튼 영역 */}
        <div className="seat-button-row">
          <button
            className="btn btn-primary seat-done-btn"
            onClick={handleDone}
          >
            예매 완료
          </button>
          <button
            className="btn btn-secondary seat-cancel-btn"
            onClick={handleCancel}
          >
            예매 취소
          </button>
        </div>
      </main>
    </div>
  );
}
