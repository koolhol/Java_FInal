// src/pages/PriceListPage.jsx
// 역할: 판매가/원가 단가 리스트를 조회하는 단순 뷰 페이지

import React from 'react';
import PriceListTable from '../components/Price/PriceListTable.jsx';

function PriceListPage() {
    return (
        <div className="erp-container price-letter">
            <header className="price-letter__header">
                <div>
                    <p className="price-letter__eyebrow">문서번호: PRC-2024-12</p>
                    <h1 className="price-letter__title">제품 단가표</h1>
                    <p className="price-letter__subtitle">공문 양식으로 정리된 단가 현황</p>
                </div>
                <div className="price-letter__stamp">OFFICIAL</div>
            </header>

            <section className="price-letter__body">
                <div className="price-letter__panel">
                    <PriceListTable />
                </div>
            </section>
        </div>
    );
}

export default PriceListPage;
