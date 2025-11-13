-- src/main/resources/data.sql

-- 재고 관리 테이블 (stock)에 초기 데이터 삽입
INSERT INTO stock (product_code, product_name, quantity, warehouse_location, last_updated_date)
VALUES
    ('PROD001', '노트북 Pro X', 50, 'A-01', NOW()),
    ('PROD002', '데스크탑 PC S5', 120, 'A-02', NOW()),
    ('PROD003', '모니터 32인치', 300, 'B-01', NOW()),
    ('PROD004', '마우스 무선', 550, 'B-03', NOW()),
    ('PROD005', '키보드 기계식', 210, 'C-05', NOW());