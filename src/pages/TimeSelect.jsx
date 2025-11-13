import { useNavigate } from "react-router-dom";

export default function TimeSelect() {
  const n = useNavigate();

  const times = [
    "11:00", "12:30", "14:00", 
    "16:00", "18:00", "20:00", "22:00"
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>시간 선택</h2>

      {times.map((t) => (
        <div key={t} style={{ marginBottom: 10 }}>
          <button
            style={{ padding: 10, minWidth: 150 }}
            onClick={() => {
              localStorage.setItem("time", t);
              n("/people");
            }}
          >
            {t}
          </button>
        </div>
      ))}
    </div>
  );
}
