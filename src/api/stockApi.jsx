
let MOCK_STOCKS = [
    { id: 1, productCode: 'P001', productName: '고성능 노트북 Pro', quantity: 50, warehouseLocation: 'A-101', lastUpdatedDate: new Date().toISOString() },
    { id: 2, productCode: 'P002', productName: '4K 모니터 27인치', quantity: 120, warehouseLocation: 'A-102', lastUpdatedDate: new Date().toISOString() },
    { id: 3, productCode: 'P003', productName: '무선 마우스 G-Series', quantity: 300, warehouseLocation: 'B-205', lastUpdatedDate: new Date().toISOString() },
    { id: 4, productCode: 'P004', productName: '인체공학 키보드', quantity: 80, warehouseLocation: 'A-101', lastUpdatedDate: new Date().toISOString() },
];

/** 1. 전체 재고 목록 조회 (Mock GET) */
export const getStockList = async () => {
    await new Promise(resolve => setTimeout(resolve, 500)); 
    console.log("[Mock API] 재고 목록을 반환합니다.");
    return MOCK_STOCKS; 
};
export const updateStockQuantity = async (id, newQuantity) => {
    // ⬇️ 실제 API 호출 제거 및 비동기 Mock 데이터 업데이트
    await new Promise(resolve => setTimeout(resolve, 300)); // 0.3초 지연 효과
    
    // 1. 목업 데이터에서 해당 ID 찾기
    const index = MOCK_STOCKS.findIndex(stock => stock.id === id);
    
    if (index === -1) {
        // ID가 없으면 에러 발생 (Mock)
        throw new Error(`[Mock API] 재고 ID ${id}를 찾을 수 없습니다.`);
    }

    // 2. 수량 업데이트 및 업데이트 시간 변경
    const updatedStock = {
        ...MOCK_STOCKS[index],
        quantity: newQuantity, 
        lastUpdatedDate: new Date().toISOString()
    };

    // 3. 목업 데이터 배열 업데이트 (프론트엔드 상태와 동기화)
    MOCK_STOCKS = [
        ...MOCK_STOCKS.slice(0, index),
        updatedStock,
        ...MOCK_STOCKS.slice(index + 1)
    ];

    console.log(`[Mock API] 재고 ID ${id} 수량이 ${newQuantity}로 업데이트되었습니다.`);
    
    // 업데이트된 객체를 반환
    return updatedStock; 
};