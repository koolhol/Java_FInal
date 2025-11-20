// src/contexts/StockContext.jsx
import React, { createContext, useContext, useReducer } from 'react';
import { MOCK_STOCKS } from '../api/mockData';

// 1. 초기 상태 정의
const initialState = {
    stocks: MOCK_STOCKS,
    purchaseOrders: [
        { id: 1001, supplier: '(주)부품월드', itemName: '4K 모니터 패널', quantity: 50, status: 'ORDERED', orderDate: new Date('2025-11-10').toISOString() }
    ],
};

// 2. 리듀서 함수: 모든 상태 변경 로직
function stockReducer(state, action) {
    switch (action.type) {
        // [재고 현황] 수량 직접 수정
        case 'UPDATE_QUANTITY': { 
            return {
                ...state,
                stocks: state.stocks.map(stock =>
                    stock.id === action.payload.id
                        ? { ...stock, quantity: action.payload.newQuantity, lastUpdatedDate: new Date().toISOString() }
                        : stock
                ),
            };
        } 

        // [재고 출하] 재고 차감
        case 'PROCESS_SHIPMENT': { 
            const newStocks = [...state.stocks];
            action.payload.items.forEach(item => {
                const stockIndex = newStocks.findIndex(s => s.id === item.id);
                if (stockIndex !== -1) {
                    newStocks[stockIndex].quantity -= item.quantity; 
                    newStocks[stockIndex].lastUpdatedDate = new Date().toISOString();
                }
            });
            return { ...state, stocks: newStocks };
        }

        // [자재 주문] 새 주문서 생성
        case 'CREATE_PURCHASE_ORDER': {
            const newOrder = {
                ...action.payload,
                id: Date.now(), 
                status: 'ORDERED',
                orderDate: new Date().toISOString()
            };
            return {
                ...state,
                purchaseOrders: [newOrder, ...state.purchaseOrders],
            };
        }
            
        default:
            return state;
    }
}

// 3. Context 생성
const StockStateContext = createContext(initialState);
const StockDispatchContext = createContext(() => null);

// 4. Provider 컴포넌트
// 2. 'export const' 대신 'export default function'으로 변경
export default function StockProvider({ children }) {
    const [state, dispatch] = useReducer(stockReducer, initialState);

    return (
        <StockStateContext.Provider value={state}>
            <StockDispatchContext.Provider value={dispatch}>
                {children}
            </StockDispatchContext.Provider>
        </StockStateContext.Provider>
    );
};

// 5. Custom Hooks (컴포넌트에서 쉽게 사용하기 위함)
// (이 부분은 수정할 필요 없음) (오류가 아닌 경고임)
export const useStockState = () => useContext(StockStateContext);
export const useStockDispatch = () => useContext(StockDispatchContext);