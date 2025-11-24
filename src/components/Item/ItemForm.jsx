// src/components/ItemForm.jsx

import React, { useState, useEffect } from 'react';
// itemApi의 등록/수정 함수와 ItemMaster 조회 함수 임포트
import { 
    addItem, 
    updateItem, 
    // 🚨 수정 완료: getItemByProductCode 대신 getItemMasterInfoByProductCode 임포트
    getItemMasterInfoByProductCode, 
} from '../../api/itemApi'; 

// ----------------------------------------------------
// 재사용 가능한 품목 등록/수정 폼 컴포넌트 (ItemForm)
// ----------------------------------------------------

const ItemForm = ({ itemToEdit, onSubmitSuccess, onClose }) => {
    // 백엔드 Item 엔티티 구조에 맞춰 필드 초기화
    const initialItem = itemToEdit || { 
        productCode: '', 
        productName: '', 
        brand: '', 
        spec: '', 
        unit: 'EA', 
        baseWarehouse: 'A창고', 
        costPrice: 0,
        salePrice: 0,
    };

    const [item, setItem] = useState(initialItem);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [masterInfoLoading, setMasterInfoLoading] = useState(false); // 마스터 정보 로딩 상태
    const isEditMode = !!itemToEdit;
    
    // 수정 모드 시, 초기 item 값을 설정
    useEffect(() => {
        if (itemToEdit) {
            // 숫자 필드가 문자열로 표시되도록 변환
            setItem({ 
                ...itemToEdit,
                costPrice: String(itemToEdit.costPrice || 0),
                salePrice: String(itemToEdit.salePrice || 0)
            });
        }
    }, [itemToEdit]);
    
    // 품목 코드 입력 시 ItemMaster 정보 자동 조회
    useEffect(() => {
        const fetchItemMasterInfo = async () => {
            const code = item.productCode.trim();
            if (!code || isEditMode) return; // 코드가 없거나 수정 모드일 때는 실행하지 않음

            setMasterInfoLoading(true);
            setError(null);

            try {
                // *** 🛑 핵심 수정 완료: getItemMasterInfoByProductCode 사용 🛑 ***
                const masterData = await getItemMasterInfoByProductCode(code); 
                
                setItem(prev => ({
                    ...prev,
                    productName: masterData.productName || '',
                    brand: masterData.brand || '',
                    spec: masterData.spec || '',
                    // 원가와 정가도 마스터 정보에서 가져옵니다.
                    costPrice: String(masterData.costPrice || 0),
                    salePrice: String(masterData.salePrice || 0),
                }));
                
            } catch (err) {
                // ItemMaster 정보 조회가 실패하면 필드를 비우고 에러를 표시합니다.
                // console.warn("ItemMaster 정보 조회 실패:", err);
                // setError(err.message || "기준 단가표에서 해당 코드를 찾을 수 없습니다."); // 에러 메시지를 사용자에게 보여줄 수 있습니다.
                setItem(prev => ({
                    ...prev,
                    productName: '',
                    brand: '',
                    spec: '',
                    costPrice: '0',
                    salePrice: '0',
                }));
            } finally {
                setMasterInfoLoading(false);
            }
        };

        const timer = setTimeout(() => {
            fetchItemMasterInfo();
        }, 500); // 0.5초 디바운싱 적용

        return () => clearTimeout(timer);
    }, [item.productCode, isEditMode]); // item.productCode가 변경될 때마다 실행

    // 폼 입력값 변경 핸들러
    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // 원가/정가는 숫자만 입력 가능하도록 처리
        if (name === 'costPrice' || name === 'salePrice') {
            const numericValue = value.replace(/[^0-9.]/g, '');
            setItem(prev => ({ ...prev, [name]: numericValue }));
        } else {
            setItem(prev => ({ ...prev, [name]: value }));
        }
    };

    // 폼 제출 핸들러 (등록/수정)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // 유효성 검사
        if (!item.productCode || !item.productName || !item.brand || !item.costPrice || !item.salePrice) {
            setError("모든 필수 항목을 입력해야 합니다.");
            setLoading(false);
            return;
        }

        try {
            // 백엔드에 전달하기 전에 숫자 필드를 Number 타입으로 변환
            const submitItem = {
                ...item,
                costPrice: Number(item.costPrice),
                salePrice: Number(item.salePrice),
            };

            if (isEditMode) {
                await updateItem(submitItem); 
                alert(`제품 코드 ${item.productCode}가 성공적으로 수정되었습니다.`);
            } else {
                await addItem(submitItem);
                alert(`새 제품 ${item.productCode}가 성공적으로 등록되었습니다.`);
            }
            
            onSubmitSuccess(); 
        } catch (err) {
            console.error("폼 제출 오류:", err);
            setError(err.message || `제품 ${isEditMode ? '수정' : '등록'}에 실패했습니다.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="erp-modal-backdrop">
            <div className="erp-modal-content" style={{ width: '400px' }}>
                <h2 className="modal-header">
                    {isEditMode ? '제품 수정' : '제품 코드 등록'}
                </h2>
                
                {error && <p style={{ color: 'red', margin: '10px 0' }}>{error}</p>}
                
                <form className="erp-form" onSubmit={handleSubmit}>
                    
                    {/* 1. 제품 코드 */}
                    <div className="form-group">
                        <label htmlFor="productCode">제품 코드 등록</label>
                        <input
                            id="productCode"
                            name="productCode"
                            type="text"
                            value={item.productCode}
                            onChange={handleChange}
                            readOnly={isEditMode || loading || masterInfoLoading}
                            placeholder="Product Code"
                            required
                        />
                        {masterInfoLoading && <p style={{ fontSize: '0.8em', color: 'gray' }}>기준 정보 조회 중...</p>}
                    </div>

                    {/* 2. 제품명 (자동 채워짐) */}
                    <div className="form-group">
                        <label htmlFor="productName">제품명</label>
                        <input
                            id="productName"
                            name="productName"
                            type="text"
                            value={item.productName}
                            // ItemMaster에서 가져오므로 수동 수정 불가
                            readOnly 
                            disabled={loading || masterInfoLoading || !item.productCode}
                            placeholder="제품 코드로 자동 채워짐"
                            required
                        />
                    </div>
                    
                    {/* 3. 브랜드 (자동 채워짐) */}
                    <div className="form-group">
                        <label htmlFor="brand">브랜드</label>
                        <input
                            id="brand"
                            name="brand"
                            type="text"
                            value={item.brand}
                            // ItemMaster에서 가져오므로 수동 수정 불가
                            readOnly
                            disabled={loading || masterInfoLoading || !item.productCode}
                            placeholder="제품 코드로 자동 채워짐"
                            required
                        />
                    </div>
                    
                    {/* 4. 원가 */}
                    <div className="form-group">
                        <label htmlFor="costPrice">원가</label>
                        <input
                            id="costPrice"
                            name="costPrice"
                            type="text" // 숫자 입력 타입이지만, 문자열 처리 후 Number로 변환
                            value={item.costPrice}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="Cost Price"
                            required
                        />
                    </div>
                    
                    {/* 5. 정가 */}
                    <div className="form-group">
                        <label htmlFor="salePrice">정가</label>
                        <input
                            id="salePrice"
                            name="salePrice"
                            type="text"
                            value={item.salePrice}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="Sale Price"
                            required
                        />
                    </div>

                    
                    {/* 필수 입력 필드가 아니므로 unit과 baseWarehouse는 숨김 또는 기본값 유지 */}
                    {/* <input type="hidden" name="unit" value={item.unit} />
                    <input type="hidden" name="baseWarehouse" value={item.baseWarehouse} /> */}


                    <div className="form-actions">
                        <button type="submit" className="form-submit-button" disabled={loading || masterInfoLoading}>
                            {loading ? '처리 중...' : (isEditMode ? '수정 완료' : '등록')}
                        </button>
                        <button type="button" className="form-cancel-button" onClick={onClose} disabled={loading || masterInfoLoading}>
                            취소
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;