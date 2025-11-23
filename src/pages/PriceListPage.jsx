// src/pages/PriceListPage.jsx

import React from 'react';
import PriceListTable from '../components/Price/PriceListTable.jsx';

function PriceListPage() {
    return (
        <div className="erp-container">
            <h1>품목 단가표</h1>
            <PriceListTable />
        </div>
    );
}

export default PriceListPage;
