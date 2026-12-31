# I1 Smart — Foundation 0.1.0

Nền tảng Smart Home / IoT Hybrid (Local + Cloud), giao diện tiếng Việt, hỗ trợ desktop và mobile.

## Stack
- Web: Vue 3 + TypeScript + Vite (điểm tích hợp Vuexy)
- API: NestJS + TypeScript
- PostgreSQL, Redis, Mosquitto MQTT, Node-RED
- Docker Compose

## Chạy thử
```bash
cp .env.example .env
# Đổi POSTGRES_PASSWORD và DATABASE_URL trong .env
docker compose up --build -d
```
Web: http://localhost:5173 | API: http://localhost:3000/api/health

Node-RED: `docker compose --profile automation up -d`, sau đó http://localhost:1880.

## Lưu ý
Foundation hiện có dashboard demo và API mẫu; chưa có authentication, schema PostgreSQL nghiệp vụ, Gateway Agent hoặc tích hợp thiết bị thật. Vuexy là template thương mại: cần đưa source có license vào `apps/web` trước khi phân phối.

Không expose PostgreSQL, Redis, MQTT hoặc Node-RED ra Internet. Cấu hình MQTT hiện tại chỉ dành cho môi trường development.