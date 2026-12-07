---
slug: mysql-stage-one
title: MySQL 学习笔记 01：从概念到约束，搭好库表骨架
summary: 从数据库基本概念、安装连接、DDL 库表操作到数据类型与主外键约束的第一阶段学习知识骨架。
featuredReason: 系统整理 MySQL 数据库建模基础，用可执行 SQL 检验每一个约束边界。
publishedAt: "2026-07-24"
tags:
  - MySQL
  - 数据库
  - DDL
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/163161740
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 先理解实体关系与数据模型，再去记忆 DDL 语法细节
  - 主键、非空、唯一与外键约束是业务数据一致性的最后一道防线
  - 用最小表结构与报错回执检验每一个约束行为
---

## 数据库建模与 DDL 起步

学习关系型数据库最忌讳一上来死记硬背语句。在工程项目（如轻·棋局的 PostgreSQL 与 Voling 的 SQLAlchemy/SQLite）里，库表结构直接决定了并发写入与查询的复杂度。

创建表时，核心关注点只有三个：**字段类型的精确边界**（如定长 vs 变长、高精度时间戳）、**主键生成策略**，以及**约束在数据库层的兜底作用**。

```sql
CREATE TABLE diary_entries (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  title VARCHAR(120) NOT NULL,
  visibility ENUM('private', 'shared') NOT NULL DEFAULT 'private',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_diary_user FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 约束边界的工程意义

应用层代码可能会出现漏判，但数据库层的 `NOT NULL`、`UNIQUE` 与 `FOREIGN KEY` 能把脏数据拦截在事务提交前。在练习阶段故意插入越界或孤儿记录并观察错误码，能帮助后续在后端开发时更快定位事务回滚原因。
