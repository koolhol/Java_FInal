import { useNavigate } from "react-router-dom";
import "./DateSelect.css";

export default function DateSelect() {
  const n = useNavigate();

  const select = (d) => {
    localStorage.setItem("date", d);
    n("/time");
  };

  return (
    <div className="page date-page">
      {/* 상단 */}
      <header className="page-header">
        <h2 className="page-title">날짜 선택</h2>
        <p className="page-subtitle">관람하실 날짜를 선택해주세요.</p>
      </header>

      {/* 본문 */}
      <main className="page-main">
        <section className="page-left">
          <div className="option-list">
            <button className="option-btn" onClick={() => select("11월 20일")}>
              11월 20일
            </button>

            <button className="option-btn" onClick={() => select("11월 21일")}>
              11월 21일
            </button>

            <button className="option-btn" onClick={() => select("11월 22일")}>
              11월 22일
            </button>
          </div>
        </section>

        {/* 오른쪽은 나중에 선택 요약(영화/시간/좌석 보여주는 곳) 만들어도 됨 */}
        {/* <aside className="page-right"></aside> */}
      </main>
    </div>
  );
}
