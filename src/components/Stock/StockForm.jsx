// src/components/StockForm.jsx

import React, { useState, useEffect } from 'react';
// 재고 API
import { addStock, updateAllStockInfo } from '../../api/stockApi';
// 품목 마스터 API (자동 채움에 사용)
import { getItemByProductCode } from '../../api/itemApi';

// ✅ 인라인 스타일 객체 정의
const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
};
const modalContentStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    maxWidth: '450px',
    width: '90%',
    boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
    position: 'relative'
};
const closeButtonStyle = {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '20px',
    color: '#555'
};


const StockForm = ({ stockToEdit, onSubmitSuccess, onClose }) => {
    const isEditMode = !!stockToEdit;

    // itemMasterId를 null로 초기화하여 신규 등록 시 유효성 검사 기준으로 사용
    const [form, setForm] = useState({
        itemMasterId: null, // 재고 등록 API (addStock) 호출 시 사용될 필수 값
        productCode: '',
        productName: '',
        quantity: 0,
        warehouseLocation: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            // 수정 모드일 때는 기존 데이터로 폼 채우기
            setForm({
                // 주의: stockToEdit에는 DB에서 조회된 itemMasterId가 포함되어 있어야 함
                itemMasterId: stockToEdit.itemMasterId || null,
                productCode: stockToEdit.productCode || '',
                productName: stockToEdit.productName || '',
                quantity: stockToEdit.quantity || 0,
                warehouseLocation: stockToEdit.warehouseLocation || ''
            });
        } else {
            // 신규 등록 모드일 때는 폼 초기화
            setForm({ itemMasterId: null, productCode: '', productName: '', quantity: 0, warehouseLocation: '' });
        }
    }, [isEditMode, stockToEdit]);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 0 : value
        }));
    };

    // 💡 품목 마스터 조회 및 itemMasterId 자동 채움 로직
    const handleProductCodeBlur = async () => {
        const code = form.productCode.trim();
        // 코드 없거나 수정 모드일 때는 실행하지 않음
        if (!code || isEditMode) return;

        // 이미 itemMasterId가 있고 코드가 동일하면 재조회하지 않음
        if (form.itemMasterId && form.productCode === code) return;

        // 품목 코드가 변경되었으므로 초기화
        setForm(prev => ({
            ...prev,
            productName: '',
            warehouseLocation: '',
            itemMasterId: null,
        }));

        setIsLoading(true);
        setError('');
        try {
            // itemApi를 통해 품목 정보 조회 (productCode 기준)
            const item = await getItemByProductCode(code);

            // ✅ 조회 성공 시, itemMasterId(item.id), 품목명, 창고 위치 자동 채움
            setForm(prev => ({
                ...prev,
                productName: item.productName,
                // 응답 필드명이 baseWarehouse라고 가정합니다.
                warehouseLocation: item.baseWarehouse,
                itemMasterId: item.id // ⬅️ 재고 등록에 사용할 Item ID
            }));

        } catch (err) {
            // 오류 발생 시 사용자에게 알림 및 관련 필드 초기화
            alert(err.message || "해당 상품 코드를 품목 마스터에서 찾을 수 없습니다.");
            setForm(prev => ({
                ...prev,
                productCode: '',
                productName: '',
                warehouseLocation: '',
                itemMasterId: null,
                quantity: 0
            }));
            setError("유효하지 않은 상품 코드입니다. 다시 입력해주세요.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // 1. 필수 값 검증
        if (!isEditMode && !form.itemMasterId) {
            setError('상품 코드를 입력하고 품목 마스터 정보를 먼저 조회해주세요.');
            return;
        }

        if (form.quantity <= 0) {
            setError('수량은 1보다 커야 합니다.');
            return;
        }

        setIsLoading(true);
        try {
            if (isEditMode) {
                // 수정 모드: 재고 ID를 기반으로 전체 정보 업데이트
                // stockToEdit.id를 사용하여 해당 재고의 고유 ID를 전달합니다.
                await updateAllStockInfo(stockToEdit.id, form);
                alert('재고 정보가 성공적으로 수정되었습니다.');
            } else {
                // 신규 등록 모드: itemId 기반으로 등록
                const newStockPayload = {
                    itemMasterId: form.itemMasterId, // ⬅️ API가 요구하는 item id
                    quantity: form.quantity,
                    warehouseLocation: form.warehouseLocation,
                    // productCode, productName은 백엔드에서 itemMasterId로 조회하여 처리할 것이라고 가정합니다.
                };
                await addStock(newStockPayload);
                alert('새 재고가 성공적으로 등록되었습니다.');
            }
            onSubmitSuccess();
        } catch (err) {
            const msg = err.message || '서버 오류가 발생했습니다.';
            // API에서 반환된 구체적인 에러 메시지를 표시
            setError(`${isEditMode ? '수정' : '등록'} 실패: ${msg}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={modalOverlayStyle}>
            <div style={modalContentStyle}>
                <h3 className="modal-header">{isEditMode ? '재고 정보 수정' : '새 재고 등록'}</h3>

                <button onClick={onClose} style={closeButtonStyle}>X</button>

                {error && <p className="error-message" style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}

                <form onSubmit={handleSubmit} className="form-layout">

                    {/* 상품 코드 입력 (onBlur로 자동 채움) */}
                    <div className="form-group">
                        <label>품목 코드:</label>
                        <input
                            type="text"
                            name="productCode"
                            value={form.productCode}
                            onChange={handleFormChange}
                            placeholder="상품 코드를 입력해주세요"
                            onBlur={handleProductCodeBlur} // 🚨 품목 정보 조회 트리거
                            readOnly={isEditMode || isLoading} // 수정 모드에서는 코드 변경 불가
                            required
                            className="fake-input"
                        />
                    </div>

                    {/* 품목명 (자동 채움 / 읽기 전용) */}
                    <div className="form-group">
                        <label>품목명:</label>
                        <input
                            type="text"
                            name="productName"
                            value={form.productName}
                            onChange={handleFormChange}
                            readOnly={true} // 읽기 전용

                            required
                            className="fake-input"
                        />
                    </div>

                    {/* 수량 입력 */}
                    <div className="form-group">
                        <label>수량:</label>
                        <input
                            type="number"
                            name="quantity"
                            value={form.quantity}
                            onChange={handleFormChange}
                            min="1"
                            required
                            className="fake-input"
                        />
                    </div>

                    {/* 창고 위치 (자동 채움 / 읽기 전용) */}
                    <div className="form-group">
                        <label>창고 위치:</label>
                        <select
                            name="warehouseLocation"
                            value={form.warehouseLocation}
                            onChange={handleFormChange}
                            required
                            className="fake-input"
                        >
                            <option value="">창고 선택</option>
                            <option value="A">창고 A</option>
                            <option value="B">창고 B</option>
                            <option value="C">창고 C</option> {/* 필요 시 추가 */}
                        </select>
                    </div>


                    <button
                        type="submit"
                        disabled={isLoading || (!isEditMode && !form.itemMasterId)}
                        className="submit-btn"
                    >
                        {isLoading ? '처리 중...' : (isEditMode ? '수정 완료' : '재고 등록')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StockForm;