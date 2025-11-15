import { useNavigate } from "react-router-dom";
import { movies } from "../data/movies";
import { useState } from "react";
import "./Home.css";

export default function Home() {
  const n = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");

  const [keyword, setKeyword] = useState("");
  const [filteredList, setFilteredList] = useState(movies);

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

  return (
    <div className="page home-page">
      {/* 상단 헤더 */}
      <header className="page-header">
        <h2 className="page-title">영화 선택</h2>
        <p className="page-subtitle">
          {user.realname
            ? `${user.realname} 님 환영합니다!`
            : "영화를 선택해 주세요."}
        </p>
      </header>

      {/* 메인 영역 */}
      <main className="page-main">
        <section className="page-left">
          {/* 검색 영역 */}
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

          {/* 영화 카드 그리드 */}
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
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: 12,
                        color: "#555",
                        padding: 5,
                        textAlign: "center",
                      }}
                    >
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

        {/* 오른쪽 영역은 나중에 예매 요약 넣을 때 사용해도 됨 */}
        {/* <aside className="page-right">
          ...
        </aside> */}
      </main>
    </div>
  );
}
