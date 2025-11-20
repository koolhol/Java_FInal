// src/App.jsx (최종 통합 및 복구 버전)

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🔐 인증 관련
import LoginPage from "./components/Loginpage.jsx";
import AuthGuard from "./components/AuthGuard.jsx";
// ❌ AuthProvider 임포트 제거 (Context 사용 안 함)

// 🧩 레이아웃
import Layout from "./components/Layout.jsx";

// 📄 페이지들
import StockManagementPage from "./pages/StockManagementPage.jsx";
import ShipmentPage from "./pages/ShipmentPage.jsx";
import PurchaseOrderPage from "./pages/PurchaseOrderPage.jsx";
import ShipmentStatusPage from './pages/ShipmentStatusPage.jsx';

import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        
        {/* --------------------------------------
            1. 로그인 페이지 (보호되지 않음)
        -------------------------------------- */}
        <Route path="/login" element={<LoginPage />} />


        {/* --------------------------------------
            2. 보호된 관리자 영역 (AuthGuard 적용)
        -------------------------------------- */}
        <Route element={<AuthGuard />}> 
          
          {/* Layout이 부모 경로 */}
          <Route path="/" element={<Layout />}>
            
            {/* 📦 재고 현황 */}
            <Route index element={<StockManagementPage />} /> 

            {/* 🚚 재고 출하 */}
            <Route path="shipment" element={<ShipmentPage />} /> 

            {/* 출하 현황 */}
            <Route path="shipment-status" element={<ShipmentStatusPage />} />

            {/* 🧾 자재 주문서 */}
            <Route path="purchase-order" element={<PurchaseOrderPage />} /> 

          </Route>

        </Route>

      </Routes>
    </Router>
  );
}

export default App;