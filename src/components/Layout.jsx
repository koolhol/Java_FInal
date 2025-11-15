// src/components/Layout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

// NavLink는 현재 활성화된 링크에 active 클래스를 자동으로 추가해줍니다.
const Layout = () => {
    return (
        <div className="app-layout">
            <nav className="sidebar">
                <div className="sidebar-header">
                    <h2>ERPSIM</h2>
                </div>
                <ul>
                    <li>
                        <NavLink to="/" end>
                            📦 재고 현황
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/shipment">
                            🚚 재고 출하
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/purchase-order">
                            🧾 자재 주문서
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <main className="content">
                {/* <Outlet /> 은 App.jsx의 자식 라우트(페이지)가 
                  렌더링되는 위치입니다. 
                */}
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;