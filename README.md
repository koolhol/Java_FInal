# ERP 재고관리 풀스택 시스템

> Spring Boot REST API와 React로 만든 재고·출하·발주 관리 웹 시스템

![Java](https://img.shields.io/badge/Java-17-007396?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)

두 지점(진주 가좌점·호탄점) 창고의 재고를 등록·조회하고, 출하와 출하 취소, 자재 발주서, 품목 단가표까지 한 화면 흐름에서 관리하는 ERP 재고관리 시스템입니다.
4인 팀 프로젝트로 진행했으며, 프론트엔드 화면과 백엔드 핵심 기능 구현을 주도했습니다.

## 📁 저장소 구성

| 브랜치 | 내용 |
|---|---|
| [`frontfinal`](https://github.com/koolhol/Java_FInal/tree/frontfinal) (기본) | React 프론트엔드 |
| [`backfinal`](https://github.com/koolhol/Java_FInal/tree/backfinal) | **Spring Boot 백엔드** |

## 🖥️ 주요 화면

| 재고 현황 | 발주·입고 관리 |
|---|---|
| ![재고 현황](docs/images/erp-stock.png) | ![발주 및 입고 관리](docs/images/erp-purchase-order.png) |
| **제품 판매(출하)** | **제품 단가표** |
| ![제품 판매](docs/images/erp-shipment.png) | ![제품 단가표](docs/images/erp-price-list.png) |

<details>
<summary>로그인 화면</summary>

![로그인](docs/images/erp-login.png)

</details>

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| **재고 관리** | 창고별 재고 등록·조회·수정·삭제, 일괄 수정·일괄 삭제 |
| **출하 처리** | 여러 품목을 한 번에 출하, 재고 수량 자동 차감 |
| **출하 취소** | 출하 기록 취소 시 차감된 재고 자동 복구 |
| **출하 현황** | 거래처·품목 키워드로 출하 이력 검색 |
| **자재 발주서** | 발주서 작성과 발주 목록 조회 |
| **품목·단가 관리** | 품목 코드 CRUD, 품목별 단가표 조회 |
| **관리자 로그인** | 세션 기반 로그인, 로그인하지 않으면 관리 화면 접근 차단 (`AuthGuard`) |

## 🔧 구현 포인트

- **출하와 재고 차감을 하나의 트랜잭션으로 처리**
  여러 품목을 출하할 때 재고 차감과 출하 기록 생성을 `@Transactional`로 묶어, 중간에 재고가 부족한 품목이 있으면 전체가 롤백되도록 했습니다.
- **출하 취소 시 재고 복구**
  출하 기록을 취소하면 출하 수량만큼 재고를 되돌리고 기록을 삭제합니다. 단순 삭제(기록만 제거)와 취소(재고 복구 포함)를 별도 API로 분리했습니다.
- **재고 부족 검증**
  출하 요청 수량이 현재 재고보다 많으면 예외를 발생시키고, 프론트엔드에서 서버의 에러 메시지를 그대로 사용자에게 보여 줍니다.
- **계층 구조 분리**
  Controller → Service → Repository → Entity로 역할을 나누고, 요청·응답은 DTO로 주고받습니다.

## 🛠 기술 스택

| 구분 | 기술 |
|---|---|
| Backend | Java 17, Spring Boot 3.5, Spring Data JPA, Spring Security, Lombok |
| Frontend | React 19, React Router 7, Axios, Vite |
| Database | MySQL 8 |

## 🔗 아키텍처

```
React (Vite, :5173)
   │  Axios · 세션 쿠키(JSESSIONID)
   ▼
Spring Boot REST API (:8080)
   Controller → Service(@Transactional) → Repository(JPA)
   ▼
MySQL
```

## 📡 API

| 메서드 | 경로 | 설명 |
|---|---|---|
| POST | `/api/auth/login` | 관리자 로그인 |
| GET · POST | `/api/stock` | 재고 목록 조회 · 재고 등록 |
| GET | `/api/stock/code/{productCode}` | 품목 코드로 재고 조회 |
| PUT | `/api/stock/{id}` · `/api/stock/{id}/quantity` | 재고 수정 · 수량 변경 |
| DELETE | `/api/stock/{id}` | 재고 삭제 |
| POST | `/api/shipments` | 출하 처리 (재고 차감) |
| POST | `/api/shipments/{id}/cancel` | 출하 취소 (재고 복구) |
| DELETE | `/api/shipments/{id}` | 출하 기록 삭제 |
| GET | `/api/shipments/status` | 출하 현황 검색 |
| GET · POST | `/api/stock/purchase-orders` | 발주서 목록 · 발주서 작성 |
| GET · POST · PUT · DELETE | `/api/item` | 품목 CRUD |
| GET | `/api/item/price-list` | 품목 단가표 |

## 📂 프론트엔드 구조

```
src
├── api/          # 재고·출하·품목 API 호출 (Axios)
├── components/   # 재고·품목·발주·단가표 테이블과 폼, 로그인, AuthGuard
├── hooks/        # useAuth (로그인 상태 관리)
├── pages/        # 재고·출하·출하현황·발주·품목·단가표 페이지
└── utils/        # 창고 코드 → 지점명 변환
```

## ▶️ 실행 방법

**Backend** (`backfinal` 브랜치)
```bash
git checkout backfinal
# MySQL 접속 정보는 환경변수로 전달
export DB_USERNAME=springboot
export DB_PASSWORD=<비밀번호>
./gradlew bootRun          # http://localhost:8080
```

**Frontend** (`frontfinal` 브랜치)
```bash
git checkout frontfinal
npm install
npm run dev                # http://localhost:5173
```

## 📝 개선할 점

- 관리자 계정이 코드에 고정되어 있어, DB 기반 사용자 관리와 비밀번호 암호화(BCrypt)가 필요합니다.
- 현재 서버 쪽 API 권한 검사는 열려 있고, 접근 제어는 프론트엔드에서만 하고 있어 Spring Security 인가 규칙 적용이 필요합니다.
- 동시에 같은 재고를 출하할 때를 대비한 락(낙관적·비관적) 처리가 필요합니다.
- API 주소가 `localhost`로 고정되어 있어 환경변수로 분리가 필요합니다.
