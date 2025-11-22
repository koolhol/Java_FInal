// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 인증 관련
import LoginPage from "./components/Loginpage.jsx";
import AuthGuard from "./components/AuthGuard.jsx";

// 레이아웃
import Layout from "./components/Layout.jsx";

// 페이지
import StockManagementPage from "./pages/StockManagementPage.jsx";
import ShipmentPage from "./pages/ShipmentPage.jsx";
import ShipmentStatusPage from './pages/ShipmentStatusPage.jsx';
import PurchaseOrderPage from "./pages/PurchaseOrderPage.jsx";
import ItemManagementPage from './pages/ItemManagementPage.jsx';

import './App.css';

function App() {
    return (
        <Router>
            <Routes>

                {/* 로그인 페이지 (보호되지 않음) */}
                <Route path="/login" element={<LoginPage />} />

                {/* 보호된 관리자 영역 */}
                <Route element={<AuthGuard />}> 
                    <Route path="/" element={<Layout />}>
                        {/* 재고 현황 */}
                        <Route index element={<StockManagementPage />} /> 

                        {/* 재고 출하 / 출하 현황 */}
                        <Route path="shipment" element={<ShipmentPage />} /> 
                        <Route path="shipment-status" element={<ShipmentStatusPage />} />

                        {/* 자재 주문서 */}
                        <Route path="purchase-order" element={<PurchaseOrderPage />} /> 

                        {/* 품목 관리 (item-management 또는 product-code) */}
                        <Route path="item-management" element={<ItemManagementPage />} />
                        <Route path="product-code" element={<ItemManagementPage />} />
                    </Route>
                </Route>

            </Routes>
        </Router>
    );
}

export default App;
