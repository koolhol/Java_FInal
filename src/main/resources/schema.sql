-- src/main/resources/schema.sql

-- 재고 테이블이 존재한다면 먼저 삭제합니다. (강제 초기화)
DROP TABLE IF EXISTS stock;

-- 재고 관리 테이블 (stock)을 새로 생성합니다.
CREATE TABLE stock (
                       id BIGINT AUTO_INCREMENT PRIMARY KEY,         -- 기본 키 (자동 증가)
                       product_code VARCHAR(50) UNIQUE NOT NULL,  -- 상품 코드 (고유하고 NULL 불허)
                       product_name VARCHAR(255) NOT NULL,        -- 상품 이름
                       quantity INT NOT NULL,                     -- 재고 수량
                       warehouse_location VARCHAR(100),           -- 창고 위치
                       last_updated_date DATETIME NOT NULL        -- 최종 업데이트 시간
);