import { useNavigate } from "react-router-dom";
import { movies } from "../data/movies";
import { sequentialSearch } from "../algorithms/sequentialSearch";
import { useState } from "react";

export default function MovieSelect() {
  const n = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [filtered, setFiltered] = useState(movies);

  const handleSearch = () => {
    if (keyword.trim() === "") {
      setFiltered(movies);
      return;
    }

    const found = sequentialSearch(movies, keyword);

    if (found) {
      setFiltered([found]);  // 찾은 영화만 표시
    } else {
      setFiltered([]); // 없음
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>영화 선택 (검색 기능: 순차탐색 적용)</h2>

      {/* 검색창 */}
      <input
        placeholder="영화 검색 (예: 귀멸)"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ padding: 8, width: 200 }}
      />
      <button onClick={handleSearch} style={{ marginLeft: 10 }}>검색</button>
      <button
        onClick={() => {
          setFiltered(movies);
          setKeyword("");
        }}
        style={{ marginLeft: 10 }}
      >
        전체보기
      </button>

      <div style={{ marginTop: 20 }}>
        {filtered.length === 0 && <p>검색 결과 없음</p>}

        {filtered.map((m, idx) => (
          <div key={idx} style={{ marginBottom: 10 }}>
            <button
              style={{ padding: 8, minWidth: 200 }}
              onClick={() => {
                localStorage.setItem("movie", m.title);
                n("/date");
              }}
            >
              {m.title}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
