import { useNavigate } from "react-router-dom";
import { movies } from "../data/movies";
import { useState } from "react";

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

  return (
    <div style={{ padding: 20 }}>
      <h2>영화 선택</h2>
      <h3>{user.realname} 님 환영합니다!</h3>

      {/* 검색창 */}
      <div style={{ marginBottom: 20 }}>
        <input
          style={{ padding: 8, width: 200 }}
          placeholder="영화 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button style={{ marginLeft: 10 }} onClick={handleSearch}>
          검색
        </button>
        <button
          style={{ marginLeft: 10 }}
          onClick={() => setFilteredList(movies)}
        >
          전체보기
        </button>
      </div>

      {/* 영화 목록 그리드 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "20px",
        }}
      >
        {filteredList.map((m, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              borderRadius: 10,
              textAlign: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              // 선택한 영화 저장 후 다음 화면으로
              localStorage.setItem("movie", m.title);
              n("/date");
            }}
          >
            <div
              style={{
                width: "100%",
                height: "180px",
                borderRadius: 10,
                overflow: "hidden",
                background: "#eee",
                marginBottom: 10,
              }}
            >
              {/* 포스터 URL이 없다면 기본 배경 */}
              {m.poster.includes("http") ? (
                <img
                  src={m.poster}
                  alt={m.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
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
                  포스터 이미지 URL을<br />movies.js에 넣어주세요.
                </div>
              )}
            </div>

            <div style={{ fontWeight: "bold" }}>{m.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
