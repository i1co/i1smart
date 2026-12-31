# Roadmap

## 0.1.0 Foundation
- [x] Khung repository, Docker Compose
- [x] NestJS health API và demo sites endpoint
- [x] Vue 3 responsive dashboard tiếng Việt
- [x] PostgreSQL, Redis, Mosquitto, Node-RED service definitions
- [ ] Tích hợp source Vuexy có license
- [ ] Kiểm thử build và chạy trên Ubuntu

## 0.2.0 Identity & Core Data
- [ ] PostgreSQL schema/migrations
- [ ] Authentication, refresh token, RBAC
- [ ] Organization/Site/Floor/Room CRUD
- [ ] Audit log

## 0.3.0 Device Core
- [ ] Device registry và capability model
- [ ] MQTT adapter + ACL
- [ ] Gateway identity/enrollment
- [ ] Device command acknowledgement

## 0.4.0 Local Gateway
- [ ] Gateway Agent
- [ ] Local persistence queue
- [ ] Zigbee2MQTT integration
- [ ] Offline automation test

## 0.5.0 Integrations
- [ ] Tuya adapter
- [ ] Generic MQTT adapter
- [ ] Modbus TCP/RTU adapter

## 0.6.0 Automation & Alerts
- [ ] Node-RED integration
- [ ] Notification service
- [ ] Event history and telemetry

## 1.0.0 Pilot
- [ ] Cloud/Gateway sync and conflict handling
- [ ] Security review, backup/restore, load test
- [ ] Pilot deployment and acceptance tests