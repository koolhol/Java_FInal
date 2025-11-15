// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StockProvider from './contexts/StockContext'; // 1. Provider 임포트
import Layout from './components/Layout'; // 2. Layout 임포트

// 3. 페이지 컴포넌트들 임포트
import StockManagementPage from './pages/StockManagementPage.jsx';
import ShipmentPage from './pages/ShipmentPage.jsx'; // (새로 만들 파일)
import PurchaseOrderPage from './pages/PurchaseOrderPage.jsx'; // (새로 만들 파일)

import './App.css'; // 전역 CSS

function App() {
  return (
    // 1. StockProvider가 앱 전체를 감싸서 데이터를 공유합니다.
    <StockProvider>
      <Router>
        <Routes>
          {/* 2. Layout 컴포넌트를 부모로 사용합니다. */}
          <Route path="/" element={<Layout />}>
            {/* 자식 페이지들 */}
            <Route index element={<StockManagementPage />} /> {/* path="/" */}
            <Route path="shipment" element={<ShipmentPage />} /> {/* path="/shipment" */}
            <Route path="purchase-order" element={<PurchaseOrderPage />} /> {/* path="/purchase-order" */}
          </Route>
        </Routes>
      </Router>
    </StockProvider>
  );
}

export default App;