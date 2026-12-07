---
slug: xiangqi-arena-deployment
title: 轻·棋局部署上线：Cloudflare、Caddy 与可回滚发布
summary: 记录静态前门、Java Undertow 源站、Docker 容器化发布校验与软链接可回滚上线流程。
publishedAt: "2026-07-24"
tags:
  - 轻棋局
  - 部署
  - Caddy
  - 运维
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161148633
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 构建完成与上传成功都不等于上线成功，必须以公网域名实际响应与共存服务健康为准
  - 通过 releases/current 软链接与数据库独立容器隔离，确保发布失败时秒级回滚
  - Caddy 配置变更前务必执行 caddy validate，防止语法失误拖垮同机多站点
---

## 单机多服务的隔离与发布基线

在生产环境 `xiangqi-vps` 上，Java 11 对弈服务（`xiangqi-stack-app-1`）、PostgreSQL 16（`xiangqi-stack-db-1`）以及前端静态站点共同由 `caddy:2.10-alpine` 承接流量。为了避免新版本上线影响既有对局，每一次发布都严格执行三步法：

1. **构建镜像与健康检查**：确保 `/health` 与数据库连接池（HikariCP）就绪。
2. **验证 Caddyfile 与共存服务**：更新反向代理配置前先运行校验命令：

```sh
docker exec xiangqi-stack-caddy-1 \
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
```

3. **公网双端抽检**：发布后立即在桌面与 `390px` 手机视口核验大厅、房间加入、WebSocket 落子同步与并发站点可用性。
