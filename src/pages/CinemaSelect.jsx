import { useNavigate } from "react-router-dom";
import { cinemas } from "../data/cinemas";

export default function CinemaSelect() {
  const n = useNavigate();

  const brand = localStorage.getItem("brand");
  const filtered = cinemas.filter(c => c.brand === brand);

  return (
    <div style={{ padding: 20 }}>
      <h2>{brand} 극장 선택</h2>

      {filtered.map(c => (
        <button 
          key={c.name}
          onClick={() => {
            localStorage.setItem("cinema", c.name);
            n("/movie");
          }}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
