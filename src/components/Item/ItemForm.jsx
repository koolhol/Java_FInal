// src/components/Item/ItemForm.jsx

import React, { useEffect, useState } from 'react';
import { addItem, updateItem, getItemMasterInfoByProductCode } from '../../api/itemApi';

// 역할: 상품 코드 입력 시 ItemMaster 정보를 불러와 자동 채우고, 신규/수정 등록 폼을 처리
const ItemForm = ({ itemToEdit, onSubmitSuccess, onClose }) => {
    const initialItem = itemToEdit || { 
        productCode: '', 
        productName: '', 
        brand: '', 
        spec: '', 
        unit: 'EA',            // 백엔드 필수값: UI는 숨김
        baseWarehouse: 'A',    // 백엔드 필수값: UI는 숨김
        costPrice: 0,
        salePrice: 0,
    };

    const [item, setItem] = useState(initialItem);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [masterInfoLoading, setMasterInfoLoading] = useState(false);
    const isEditMode = !!itemToEdit;

    // 편집 모드일 때 문자열 가격으로 변환하여 입력 필드에 표시
    useEffect(() => {
        if (itemToEdit) {
            setItem({
                ...itemToEdit,
                costPrice: String(itemToEdit.costPrice ?? 0),
                salePrice: String(itemToEdit.salePrice ?? 0),
            });
        }
    }, [itemToEdit]);

    // 신규 등록 시 상품 코드 입력하면 ItemMaster 정보를 자동 조회해 채움
    useEffect(() => {
        const fetchItemMasterInfo = async () => {
            const code = (item.productCode || '').trim();
            if (!code || isEditMode) return;

            setMasterInfoLoading(true);
            setError(null);
            try {
                const masterData = await getItemMasterInfoByProductCode(code);
                setItem((prev) => ({
                    ...prev,
                    productName: masterData.productName || '',
                    brand: masterData.brand || '',
                    spec: masterData.spec || '',
                    unit: masterData.unit || prev.unit || 'EA',
                    baseWarehouse: masterData.baseWarehouse || prev.baseWarehouse || 'A',
                    costPrice: String(masterData.costPrice ?? 0),
                    salePrice: String(masterData.salePrice ?? 0),
                }));
            } catch (err) {
                // 조회 실패 시 필수 필드만 초기화하고 계속 입력 가능
                setItem((prev) => ({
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

        const timer = setTimeout(fetchItemMasterInfo, 400);
        return () => clearTimeout(timer);
    }, [item.productCode, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'costPrice' || name === 'salePrice') {
            const numericValue = value.replace(/[^0-9.]/g, '');
            setItem((prev) => ({ ...prev, [name]: numericValue }));
        } else {
            setItem((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!item.productCode || !item.productName || !item.brand || item.costPrice === '' || item.salePrice === '') {
            setError('모든 필수 값을 입력해주세요.');
            setLoading(false);
            return;
        }

        try {
            const submitItem = {
                ...item,
                unit: item.unit || 'EA',
                baseWarehouse: item.baseWarehouse || 'A',
                costPrice: Number(item.costPrice),
                salePrice: Number(item.salePrice),
            };

            if (isEditMode) {
                await updateItem(submitItem);
                alert(`상품 코드 ${item.productCode}가 수정되었습니다.`);
            } else {
                await addItem(submitItem);
                alert(`신규 상품 ${item.productCode}가 등록되었습니다.`);
            }
            onSubmitSuccess();
        } catch (err) {
            console.error('폼 제출 오류:', err);
            setError(err.message || `상품 ${isEditMode ? '수정' : '등록'}에 실패했습니다.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="erp-modal-backdrop">
            <div className="erp-modal-content" style={{ width: '400px' }}>
                <h2 className="modal-header">{isEditMode ? '상품 수정' : '상품 코드 등록'}</h2>

                {error && <p style={{ color: 'red', margin: '10px 0' }}>{error}</p>}

                <form className="erp-form" onSubmit={handleSubmit}>
                    {/* 1. 상품 코드 */}
                    <div className="form-group">
                        <label htmlFor="productCode">상품 코드 입력</label>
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
                        {masterInfoLoading && (
                            <p style={{ fontSize: '0.8em', color: 'gray' }}>기본 정보 조회 중...</p>
                        )}
                    </div>

                    {/* 2. 상품명 (자동 채움) */}
                    <div className="form-group">
                        <label htmlFor="productName">상품명</label>
                        <input
                            id="productName"
                            name="productName"
                            type="text"
                            value={item.productName}
                            readOnly
                            disabled={loading || masterInfoLoading || !item.productCode}
                            placeholder="상품 코드로 자동 채움"
                            required
                        />
                    </div>

                    {/* 3. 브랜드 (자동 채움) */}
                    <div className="form-group">
                        <label htmlFor="brand">브랜드</label>
                        <input
                            id="brand"
                            name="brand"
                            type="text"
                            value={item.brand}
                            readOnly
                            disabled={loading || masterInfoLoading || !item.productCode}
                            placeholder="상품 코드로 자동 채움"
                            required
                        />
                    </div>

                    {/* 원가 */}
                    <div className="form-group">
                        <label htmlFor="costPrice">원가</label>
                        <input
                            id="costPrice"
                            name="costPrice"
                            type="text"
                            value={item.costPrice}
                            onChange={handleChange}
                            disabled={loading}
                            placeholder="Cost Price"
                            required
                        />
                    </div>

                    {/* 7. 정가 */}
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

                    <div className="form-actions">
                        <button type="submit" className="form-submit-button" disabled={loading || masterInfoLoading}>
                            {loading ? '처리 중...' : isEditMode ? '수정 완료' : '등록'}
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
