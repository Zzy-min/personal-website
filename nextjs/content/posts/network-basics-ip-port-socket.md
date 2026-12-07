---
slug: network-basics-ip-port-socket
title: 网络基础一次理清：IP、端口、套接字与 TCP/UDP
summary: 用五元组串起一次完整网络通信，厘清 IP 寻址、端口复用、Socket 抽象与 TCP/UDP 传输层差异。
publishedAt: "2026-07-23"
tags:
  - 计算机网络
  - TCP/IP
  - UDP
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/163137819
featured: false
relatedProjectSlugs:
  - xiangqi-arena
  - codex-router
takeaways:
  - IP 负责定位主机，端口负责定位进程，Socket 五元组唯一标识一条通信连接
  - TCP 提供面向连接、字节流与可靠有序传输，适合 WebSocket 房间同步与 SSE 代理
  - UDP 无连接低开销，理解粘包/拆包与超时重传机制是排查网关并发问题的基础
---

## 五元组与 Socket 抽象

无论是本地路由网关 `codex-router` 监听本地环回端口，还是轻·棋局维持多端 WebSocket 对战，底层都绕不开网络五元组：

```text
{ 协议类型 (TCP/UDP), 源 IP, 源端口, 目的 IP, 目的端口 }
```

操作系统通过 **Socket（套接字）** 把复杂的内核协议栈封装成文件描述符读写接口。理解 `listen`、`accept`、`TIME_WAIT` 与端口占用，能在本地调试网关端口冲突或反向代理断连时迅速定位根因。

## TCP 与 UDP 在实战中的取舍

- **TCP**：通过三次握手、序列号确认与滑动窗口保证数据不丢不乱，代价是队头阻塞；在 SSE 流式协议转发中，正因为 TCP 是无边界字节流，应用层必须自己做按行与 JSON 帧切分。
- **UDP**：直接发送数据包，无握手与重传机制，适合音视频实时流或 DNS 查询等对延迟极度敏感的场景。
