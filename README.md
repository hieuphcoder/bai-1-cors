# Bài 01: Fix lỗi CORS thực chiến giữa ReactJS & Java Spring Boot

Demo chính thức cho video #01 trên kênh YouTube **Debug Cùng Hiệu**.

## Cấu trúc thư mục

- `backend/` — Spring Boot 3.5.9 (Java 21) + Spring Security 6 demo (`http://localhost:8080`)
- `frontend/` — React 19 + Vite demo (`http://localhost:5173`)

## Cách chạy nhanh

### 1. Chạy Backend (Spring Boot - cổng 8080)

```bash
cd backend
mvn spring-boot:run
```

### 2. Chạy Frontend (React - cổng 5173)

```bash
cd frontend
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173` và bấm `F12` để theo dõi tab **Console** & **Network**.
