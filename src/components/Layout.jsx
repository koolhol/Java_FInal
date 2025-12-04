// src/components/Layout.jsx (원래 구조 유지)

import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const Layout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        alert('로그아웃 되었습니다.');
        navigate('/login');
    };

    return (
        <div className="app-layout">
            
            <header className="top-header">
                <div className="logo">
                    <span>한화 텔레폰</span>
                    <span className="year-select">2025년 ▾</span>
                </div>
                <div className="header-utils">
                    {/* 로그아웃 버튼 */}
                    <button 
                        onClick={handleLogout} 
                        className="auth-button secondary" 
                        style={{ marginLeft: "12px" }}
                    >
                        로그아웃
                    </button>
                </div>
            </header>

            {/* 2. 메인 아이콘 툴바 */}
            <nav className="main-toolbar">
                <ul>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📄</div>
                        <span>기초정보</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📄</div>
                        <span>제품 단가표</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📦</div>
                        <span>제품 관리</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📈</div>
                        <span>고객관리CMS</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">⚙️</div>
                        <span>환경설정</span>
                    </li>
                </ul>
            </nav>

            {/* 3. 메인 영역: 사이드바 + 컨텐츠 */}
            <div className="body-container">
                
                {/* 사이드바 */}
                <nav className="sidebar">
                    <div className="sidebar-header">
                        <h3>메뉴</h3>
                    </div>

                    <ul className="tree-menu">
                        <li className="tree-category">
                            <span>📁 기초정보</span>
                        </li>
                        <li className="tree-category active">
                            <span>📁 제품 재고/관리</span>
                            <ul className="tree-items">
                                <li>
                                <NavLink to="/product-price-list">
                                    <span className="tree-icon">📄</span> 제품 단가표
                                </NavLink>
                                </li>
                                <li>
                                <NavLink to="/product-code">
                                    <span className="tree-icon">📄</span> 제품 코드관리
                                </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/" end>
                                        <span className="tree-icon">📄</span> 제품 재고 현황
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/shipment">
                                        <span className="tree-icon">📄</span> 제품 판매
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/shipment-status">
                                        <span className="tree-icon">📄</span> 판매 현황 목록
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/purchase-order">
                                        <span className="tree-icon">📄</span> 발주 및 입고관리
                                    </NavLink>
                                </li>
                            </ul>
                        </li>

                        <li className="tree-category active">
                            <span>📁 고객관리</span>
                        </li>
                        <li className="tree-category active">
                            <span>📁 환경설정</span>
                        </li>
                    </ul>
                </nav>

                {/* 콘텐츠 영역 */}
                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;