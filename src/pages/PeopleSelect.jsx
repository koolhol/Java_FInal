import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./PeopleSelect.css";

export default function PeopleSelect() {
  const n = useNavigate();
  const [adult, setAdult] = useState(0);
  const [teen, setTeen] = useState(0);

  const handleNext = () => {
    const total = adult + teen;
    if (total === 0) {
      alert("최소 1명 이상 선택해주세요.");
      return;
    }

    localStorage.setItem("adult", adult);
    localStorage.setItem("teen", teen);

    n("/seat");
  };

  return (
    <div className="page people-page">
      {/* 상단 헤더 */}
      <header className="page-header">
        <h2 className="page-title">인원 선택</h2>
        <p className="page-subtitle">관람하실 인원을 선택해주세요.</p>
      </header>

      {/* 본문 */}
      <main className="page-main">
        <section className="page-left">
          <div className="people-select-box">
            {/* 성인 */}
            <div>
              <div className="people-label">성인</div>
              <select
                className="people-select"
                value={adult}
                onChange={(e) => setAdult(Number(e.target.value))}
              >
                {[...Array(11)].map((_, v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* 청소년 */}
            <div>
              <div className="people-label">청소년</div>
              <select
                className="people-select"
                value={teen}
                onChange={(e) => setTeen(Number(e.target.value))}
              >
                {[...Array(11)].map((_, v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* 다음 버튼 */}
            <button
              className="btn btn-primary people-next-btn"
              onClick={handleNext}
            >
              좌석 선택
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
