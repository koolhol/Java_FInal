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
            
            {/* 1. 상단 파란색 헤더 */}
            <header className="top-header">
                <div className="logo">
                    <span>최 강 한 화</span>
                    <span className="year-select">2025년 ▾</span>
                </div>
                <div className="header-utils">
                    <span>최 강 한 화</span>
                    <span>⚙️</span>
                    <span>❓</span>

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
                        <div className="toolbar-icon">📦</div>
                        <span>품목/관리</span>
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
                        {/* 🟢 기초정보 (품목 코드 등록 메뉴만 추가) */}
                        <li className="tree-category">
                            <span>📁 기초정보</span>
                            <ul className="tree-items">
                                <NavLink to="/item-management">
                                    <span className="tree-icon">📄</span> 품목 코드 등록
                                </NavLink> 
                                <li className="fake-item"><span className="tree-icon">📄</span>거래처</li>
                                <li className="fake-item"><span className="tree-icon">📄</span>품목</li>
                                <li className="fake-item"><span className="tree-icon">📄</span>범주/분류</li>
                            </ul>
                        </li>

                        {/* 🔵 재고/생산 (원래 구조 유지) */}
                        <li className="tree-category active">
                            <span>📁 재고/생산</span>
                            <ul className="tree-items">
                                {/* NavLink에 to 속성이 없는 것 수정: /product-code 경로로 연결 가정 */}
                                <NavLink to="/product-code">
                                    <span className="tree-icon">📄</span> 제품 코드관리
                                </NavLink>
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
                                        <span className="tree-icon">📄</span>  주문서
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                        
                        {/* 🔴 품목 코드 (원래 구조 유지) */}
                        <li className="tree-category active">
                            <span>📁 품목 코드</span>
                            <ul className="tree-items">
                                <li>
                                    {/* 원래 비어있던 li 요소 유지 */}
                                </li>
                            </ul>
                        </li>

                        {/* 🔴 창고 (원래 구조 유지) */}
                        <li className="tree-category active">
                            <span>📁 창고</span>
                            <ul className="tree-items">
                                <li>
                                    {/* 원래 비어있던 li 요소 유지 */}
                                </li>
                            </ul>
                        </li>
                        
                        {/* 금융/회계 (원래 구조 유지) */}
                        <li className="tree-category">
                            <span>📁 금융/회계</span>
                            <ul className="tree-items">
                                <li className="fake-item"><span className="tree-icon">📄</span>신용카드</li>
                                <li className="fake-item"><span className="tree-icon">📄</span>거래처원장</li>
                            </ul>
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