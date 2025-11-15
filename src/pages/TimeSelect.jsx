import { useNavigate } from "react-router-dom";
import "./TimeSelect.css";

export default function TimeSelect() {
  const n = useNavigate();

  const times = ["11:00", "12:30", "14:00", "16:00", "18:00", "20:00", "22:00"];

  const selectTime = (t) => {
    localStorage.setItem("time", t);
    n("/people");
  };

  return (
    <div className="page time-page">
      {/* 상단 영역 */}
      <header className="page-header">
        <h2 className="page-title">시간 선택</h2>
        <p className="page-subtitle">관람하실 시간을 선택해주세요.</p>
      </header>

      {/* 내용 */}
      <main className="page-main">
        <section className="page-left">
          <div className="option-list">
            {times.map((t) => (
              <button
                key={t}
                className="option-btn"
                onClick={() => selectTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        {/* 오른쪽 레이아웃 (추후 요약 화면용) */}
        {/* <aside className="page-right"></aside> */}
      </main>
    </div>
  );
}
