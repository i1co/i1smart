# I1 Smart — Thiết kế kỹ thuật

## Nguyên tắc
- Local-first cho điều khiển và automation quan trọng.
- Cloud quản lý danh tính, tổ chức, công trình và desired configuration.
- Gateway thực thi tại site, không mở cổng quản trị ra Internet.
- UI dùng capability model, không phụ thuộc hãng thiết bị.

## Cloud
Nginx/TLS, Vue Web, NestJS API, PostgreSQL, Redis, MQTT broker và backup.

## Site Gateway
Gateway Agent, Local MQTT, Zigbee2MQTT, Node-RED, persistent event queue và adapter cho Modbus/TCP/HTTP/Tuya tùy tích hợp.

## Đồng bộ
- Cloud giữ desired configuration và version.
- Gateway gửi reported state, telemetry và event có event_id.
- Lệnh có command_id, issued_at, expires_at và idempotency key.
- Gateway xác nhận accepted/executed/failed.
- Offline: buffer event; online: gửi lại theo thứ tự, chống trùng bằng event_id.
- Không ghi đè desired state mới bằng reported state cũ.

## MQTT topics dự kiến
- `i1/{orgId}/{siteId}/{gatewayId}/availability`
- `i1/{orgId}/{siteId}/{gatewayId}/telemetry/{deviceId}`
- `i1/{orgId}/{siteId}/{gatewayId}/state/{deviceId}`
- `i1/{orgId}/{siteId}/{gatewayId}/command/{deviceId}`
- `i1/{orgId}/{siteId}/{gatewayId}/event`

Production phải dùng TLS, credential/chứng chỉ riêng từng gateway, ACL theo site, không anonymous và không expose broker local ra WAN.

## Data model
Organization → Site → Building/House → Floor → Room → Device. Gateway gắn với Site. Telemetry cần retention và partitioning theo thời gian khi tăng tải.

## Bảo mật
RBAC và tenant isolation; password hash Argon2id/bcrypt; access token ngắn hạn và refresh rotation; audit log; secrets không commit; OTA ký số và rollback. Báo cháy phải có còi/logic tại chỗ độc lập; I1 Smart chỉ giám sát/tích hợp.

## Vuexy
Vuexy là template thương mại. Chỉ đưa source vào repo khi có license phù hợp; thay layout/components demo bằng template đã cấp phép.