import "./Done.css";
import { useNavigate } from "react-router-dom";

export default function Done() {
  const n = useNavigate();

  return (
    <div className="page done-page">
      <div className="done-box">
        <h1 className="done-title">예매가 완료되었습니다!</h1>
        <p className="done-subtitle">
          예매하신 내역은 홈 화면 또는 저장된 정보에서 확인하실 수 있습니다.
        </p>

        <button
          className="btn btn-primary btn-block done-btn"
          onClick={() => n("/home")}
        >
          홈으로 돌아가기
        </button>
      </div>
    </div>
  );
}
