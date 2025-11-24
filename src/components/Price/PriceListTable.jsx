import React, { useEffect, useState } from "react";
import { getItemPriceList } from "../../api/itemApi";

function PriceListTable() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getItemPriceList();
                setItems(data);
            } catch (err) {
                setError(err.message || "데이터를 불러오는 중 오류 발생");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <p>로딩 중...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div className="table-wrapper">
            <h3>제품 단가표</h3>
            <table className="erp-table">
                <thead>
                    <tr>
                        <th>제품코드</th>
                        <th>브랜드</th>
                        <th>제품명</th>
                        <th>원가</th>
                        <th>정가</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.productCode}>
                            <td>{item.productCode}</td>
                            <td>{item.brand}</td>
                            <td>{item.productName}</td>
                            <td>{item.costPrice}</td>
                            <td>{item.salePrice}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PriceListTable;
