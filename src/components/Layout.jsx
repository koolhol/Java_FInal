// src/components/Layout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="app-layout">
            
            {/* 1. 상단 파란색 헤더 */}
            <header className="top-header">
                <div className="logo">
                    <span>기업 이름</span>
                    <span className="company-name">부재</span>
                    <span className="year-select">2025년 ▾</span>
                </div>
                <div className="header-utils">
                    <span>기업 이름</span>
                    <span>⚙️</span>
                    <span>❓</span>
                </div>
            </header>

            {/* 2. 메인 아이콘 툴바 (구조 변경) */}
            <nav className="main-toolbar">
                <ul>
                    {/* 가짜 버튼들 - 아이콘 + 텍스트 구조로 변경 */}
                    <li className="fake-btn">
                        <div className="toolbar-icon">📄</div>
                        <span>기초정보</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">🧾</div>
                        <span>거래처/영업</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📦</div>
                        <span>품목/재고</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">💰</div>
                        <span>회계/재무</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">🧑‍💼</div>
                        <span>인사/급여</span>
                    </li>
                    <li className="fake-btn">
                        <div className="toolbar-icon">📉</div>
                        <span>세무신고</span>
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

            {/* 3. 메인 바디 (사이드바 + 컨텐츠) */}
            <div className="body-container">
                {/* 사이드바 (아이콘 추가) */}
                <nav className="sidebar">
                    <div className="sidebar-header">
                        <h3>메뉴</h3>
                    </div>
                    
                    <ul className="tree-menu">
                        <li className="tree-category">
                            <span>📁 기초정보</span>
                            <ul className="tree-items">
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>거래처
                                </li>
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>품목
                                </li>
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>범주/분류
                                </li>
                            </ul>
                        </li>
                        
                        <li className="tree-category active">
                            <span>📁 재고/생산</span>
                            <ul className="tree-items">
                                {/* ⬇️ 실제 기능 링크 ⬇️ */}
                                <li>
                                    <NavLink to="/" end>
                                        <span className="tree-icon">📄</span>
                                        재고 현황
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/shipment">
                                        <span className="tree-icon">📄</span>
                                        재고 출하
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/purchase-order">
                                        <span className="tree-icon">📄</span>
                                        자재 주문서
                                    </NavLink>
                                </li>
                                {/* ⬆️ 실제 기능 링크 ⬆️ */}
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>전표처리(재고)
                                </li>
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>미수/미지급현황
                                </li>
                            </ul>
                        </li>

                        <li className="tree-category">
                            <span>📁 금융/회계</span>
                            <ul className="tree-items">
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>신용카드
                                </li>
                                <li className="fake-item">
                                    <span className="tree-icon">📄</span>거래처원장
                                </li>
                            </ul>
                        </li>
                    </ul>
                </nav>
                
                <main className="content">
                    <Outlet /> 
                </main>
            </div>
        </div>
    );
};

export default Layout;