# BUG-20260823-01：公开链接仍指向失效的 Netlify 旧域名

## 文档信息

- ID：BUG-20260823-01
- 状态：Closed
- 创建日期：2026-08-23
- 更新日期：2026-12-21
- 关联产品：[`PRD.md`](PRD.md)
- 发现来源：[`REQ-20260823-01-remove-demo-articles.md`](REQ-20260823-01-remove-demo-articles.md) 发布后生产验收

## 直接问题

仓库 README、SEO `siteUrl` 与历史验收记录仍把 `https://harmonious-sprite-8b742a.netlify.app/` 作为公开站点地址，但该域名的首页、sitemap 和内容详情均返回 404。

## 复现环境与步骤

1. 读取 `README.md` 与 `src/site/seo.ts` 中的公开地址。
2. 对 `https://harmonious-sprite-8b742a.netlify.app/` 和 `/sitemap.xml` 发起只读 HTTPS 请求。
3. 两个请求均返回 404；两个当前保留文章地址也返回 404。
4. 通过 Netlify 项目只读查询确认当前项目名为 `eelex-journal-hub`，生产域名为 `https://eelex-journal-hub.netlify.app/`。

## 预期结果

README、canonical、sitemap、robots 和 RSS 使用当前有效的正式生产基址，公开链接能够访问站点。

## 实际结果

- 旧域名所有已检查路径返回 404。
- 当前真实生产域名的首页、sitemap 和两篇 ELX 内容均返回 200。
- 本次内容删除部署 `6a89e60e1eecab0008596409` 状态为 `ready`，Commit 为 `5c6c483`。

## 根本原因与设计缺口

站点公开基址以硬编码字符串分散在 README、SEO 与历史验证契约中；Netlify 项目域名发生变化后，没有单一权威配置与发布前有效性检查同步阻止旧地址继续对外展示。

## 本次处理边界

本次只登记已确认缺陷，不修改域名、SEO、README、测试、Netlify 设置或历史记录。修复需要独立 REQ/DEV，统一当前生产基址并验证 canonical、sitemap、robots、RSS、README 与生产路由。

## 验证证据

- 2026-08-23：旧域名首页、sitemap、两个当前内容详情均返回 404。
- 2026-08-23：`https://eelex-journal-hub.netlify.app/`、其 sitemap 与两个当前内容详情均返回 200。
- Netlify 当前生产部署与 GitHub `main@5c6c483` 一致，说明本次文章删除部署成功，404 不是本次构建失败导致。
- 2026-12-21 生产复验：GitHub `main@97f50a8` 自动触发 Netlify 生产部署 `6b281a837466e4b985832e5e`（`state: ready`，耗时 29 秒，发布 20 个静态页与 165 个资源）。实测 `https://eelex-journal-hub.netlify.app/sitemap.xml` 全部 17 个 URL 以及 `/search`、`/robots.txt`、`/sitemap.xml`、`/rss.xml` 均返回 HTTP 200；首页 canonical、`robots.txt`、`sitemap.xml` 与 `rss.xml` 均已指向 `https://eelex-journal-hub.netlify.app/` 且不再包含 `harmonious-sprite-8b742a.netlify.app`。

## 遗留问题

- 无（2026-12-21 已随 `REQ-20261221-01` 完成线上发布与全量回读验证，缺陷关闭为 `Closed`）。
