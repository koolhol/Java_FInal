// src/components/StockUpdateForm.jsx
import React, { useState } from 'react';

const StockUpdateForm = React.memo(({ stockId, currentQuantity, onUpdate }) => {
    const [newQuantity, setNewQuantity] = useState(currentQuantity);
    const [isUpdating, setIsUpdating] = useState(false);

    // currentQuantity가 변경될 때 (상위 페이지에서 상태 업데이트 시) input 값도 동기화
    // 이펙트를 사용해 props 변경에 반응
    React.useEffect(() => {
        setNewQuantity(currentQuantity);
    }, [currentQuantity]); 

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newQuantity < 0) {
            alert("수량은 0 미만일 수 없습니다.");
            return;
        }
        // Number()로 형 변환하여 타입 오류 방지
        const quantityToUpdate = Number(newQuantity); 

        if (quantityToUpdate === currentQuantity) {
            alert("수량이 변경되지 않았습니다.");
            return;
        }

        setIsUpdating(true);
        try {
            await onUpdate(stockId, quantityToUpdate);
        } catch (error) {
            // 실패 시, 입력 필드를 원래 수량으로 되돌림
            setNewQuantity(currentQuantity);
            // 에러는 상위 컴포넌트에서 이미 처리했으므로 여기서는 로그만 남깁니다.
            console.error('Update failed in form:', error); 
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="stock-form">
            <input
                type="number"
                value={newQuantity}
                // 입력 시 Number로 변환하여 상태에 저장
                onChange={(e) => setNewQuantity(Number(e.target.value))}
                min="0"
                className="stock-input"
                disabled={isUpdating}
            />
            <button type="submit" className="stock-button" disabled={isUpdating}>
                {isUpdating ? '처리 중...' : '수정'}
            </button>
        </form>
    );
});

export default StockUpdateForm;