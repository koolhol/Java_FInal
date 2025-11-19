import { useNavigate } from "react-router-dom";
import { movies } from "../data/movies";
import { useState } from "react";
import "./Home.css";

// 현재까지 선택된 예매 정보 읽기 (리팩토링 버전)
function readSelectedInfo() {
  // 공통 기본값 한 번만 정의
  const EMPTY = {
    movie: "미선택",
    date: "미선택",
    time: "미선택",
    adult: 0,
    teen: 0,
    total: 0,
    seatsText: "미선택",
  };

  try {
    const movie = localStorage.getItem("movie") || "미선택";
    const date = localStorage.getItem("date") || "미선택";
    const time = localStorage.getItem("time") || "미선택";

    const adult = Number(localStorage.getItem("adult") || 0);
    const teen = Number(localStorage.getItem("teen") || 0);
    const total = adult + teen;

    // 좌석 정보
    const seatRaw = localStorage.getItem("selectedSeats");
    let seatsText = "미선택";

    if (seatRaw) {
      const seatIdxList = JSON.parse(seatRaw);

      /*
        ✅ 순차 탐색 적용(Sequential Search)
        seatIdxList 배열을 "앞에서부터 순서대로" 탐색하면서
        - 현재 인덱스를 행/열로 계산하여
        - 사람이 읽을 수 있는 좌석 번호 문자열로 변환함.
        → 배열을 정해진 순서대로 하나씩 확인하는 '순차 탐색' 구조.
      */
      if (Array.isArray(seatIdxList) && seatIdxList.length > 0) {
        const COL = 8; // 한 줄에 8좌석

        const labels = seatIdxList.map((idx) => {
          const row = Math.floor(idx / COL) + 1;
          const col = (idx % COL) + 1;
          return `${row}열 ${col}번`;
        });

        seatsText = labels.join(", ");
      }
    }

    return { movie, date, time, adult, teen, total, seatsText };
  } catch {
    // localStorage / JSON 파싱 실패시 전부 기본값
    return EMPTY;
  }
}

export default function Home() {
  const n = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");

  const [keyword, setKeyword] = useState("");
  const [filteredList, setFilteredList] = useState(movies);

  // 오른쪽 티켓 정보 패널에서 사용할 데이터
  const selectedInfo = readSelectedInfo();

  /*
    ✅ 순차 탐색 적용(Sequential Search)
    검색 기능에서 movies 배열 전체를 filter()로 순서대로 훑으며,
    - 영화 제목이 검색 키워드를 포함하는지
    - 앞에서부터 하나씩 검사하는 방식.
    즉, 조건을 만족하는 항목을 찾기 위해 배열을 처음부터 끝까지 탐색 → 순차 탐색.
  */
  const handleSearch = () => {
    if (keyword.trim() === "") {
      setFilteredList(movies);
      return;
    }

    const result = movies.filter((m) =>
      m.title.toLowerCase().includes(keyword.toLowerCase())
    );

    setFilteredList(result);
  };

  const handleReset = () => {
    setKeyword("");
    setFilteredList(movies);
  };

  const handleSelectMovie = (m) => {
    localStorage.setItem("movie", m.title);
    n("/date");
  };

  // 예매 취소
  const handleCancelReservation = () => {
    if (!window.confirm("현재 예매 진행 중인 정보를 모두 초기화할까요?"))
      return;

    localStorage.removeItem("movie");
    localStorage.removeItem("date");
    localStorage.removeItem("time");
    localStorage.removeItem("adult");
    localStorage.removeItem("teen");
    localStorage.removeItem("selectedSeats");

    window.location.reload();
  };

  return (
    <div className="page home-page">
      {/* 상단 헤더 */}
      <header className="page-header">
        {/* 왼쪽 영역 */}
        <div className="page-header-left">
          <h2 className="page-title">영화 선택</h2>
          <p className="page-subtitle">
            {user.realname
              ? `${user.realname} 님 환영합니다!`
              : "영화를 선택해 주세요."}
          </p>
          <p className="brand-subtitle">알고리즘 시네마</p>
        </div>

        {/* 오른쪽 상단 브랜드 타이틀 */}
        <div className="page-header-right">
          <span className="brand-title">
            <span className="highlight">알고리즘</span> 시네마
          </span>
        </div>
      </header>

      {/* 메인 영역 */}
      <main className="page-main">
        {/* 왼쪽 : 검색 + 영화 카드 */}
        <section className="page-left">
          <div className="search-row">
            <input
              className="input search-input"
              placeholder="영화 검색"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              className="btn btn-primary search-btn"
              onClick={handleSearch}
            >
              검색
            </button>
            <button
              className="btn btn-secondary search-btn"
              onClick={handleReset}
            >
              전체보기
            </button>
          </div>

          <div className="card-grid">
            {filteredList.map((m, idx) => (
              <div
                key={idx}
                className="movie-card"
                onClick={() => handleSelectMovie(m)}
              >
                <div className="movie-poster">
                  {m.poster ? (
                    <img
                      src={m.poster}
                      alt={m.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "12px",
                      }}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      포스터 이미지 URL을
                      <br />
                      movies.js에 넣어주세요.
                    </div>
                  )}
                </div>

                <div className="movie-title">{m.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 오른쪽 : 티켓 정보 패널 (단일 박스) */}
        <aside className="ticket-panel">
          <h3 className="ticket-title">티켓 정보</h3>

          <div className="ticket-body">
            <p className="ticket-row">
              <span className="row-label">영화</span>
              <span className="row-value">{selectedInfo.movie}</span>
            </p>
            <p className="ticket-row">
              <span className="row-label">날짜</span>
              <span className="row-value">{selectedInfo.date}</span>
            </p>
            <p className="ticket-row">
              <span className="row-label">시간</span>
              <span className="row-value">{selectedInfo.time}</span>
            </p>
            <p className="ticket-row">
              <span className="row-label">인원</span>
              <span className="row-value">
                성인 {selectedInfo.adult}명 / 청소년 {selectedInfo.teen}명 (
                {selectedInfo.total}명)
              </span>
            </p>
            <p className="ticket-row">
              <span className="row-label">좌석</span>
              <span className="row-value">{selectedInfo.seatsText}</span>
            </p>

            <p className="ticket-guide">
              각 단계(영화/날짜/시간/인원/좌석)를 선택하면
              <br />이 패널에서 한눈에 확인할 수 있어요.
            </p>
          </div>

          <button
            type="button"
            className="ticket-cancel-btn"
            onClick={handleCancelReservation}
          >
            예매 취소
          </button>
        </aside>
      </main>
    </div>
  );
}
