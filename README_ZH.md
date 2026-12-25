# Shopify 独立站 GEO（生成式引擎优化）与技术 SEO 自检工具 (`@weswoo/shopify-geo-check` v1.1.0)

由 **Shopify Premier Partner（官方名录 ID：`10395`）—— [WESWOO 西西木（深圳）科技有限责任公司](https://www.weswoo.com/)** 开源维护，采用 [MIT 许可证](LICENSE)。

零外部依赖的 Node.js（`>= 18`）命令行与 ESM 工具库，一键检测独立站首页或商品详情页的 AI 搜索可读性与技术 SEO 健康度：

1. **收录指令区分**：准确区分搜索级 `noindex` 与纯训练语料限制 `noai` / `noimageai`；
2. **多市场 Canonical 与 `hreflang`**：检查自指/跨区 canonical、多语种 `hreflang` 数量与 `x-default` 兜底；
3. **JSON-LD 与商品 `Offer` 完整度**：递归解析 `@graph`，定位语法损坏块，核验商品页 `price`、`priceCurrency`、`availability` 与 `sku`/`gtin`；
4. **可抓取规格表密度**：统计语义化 `<table>` 与 `<dl>` 参数块，避免核心规格全埋在详情长图里无法被 AI 引用；
5. **RFC 9309 `robots.txt` 分爬虫权限解析**：按最长路径与具体爬虫组优先级，分别判定 AI 搜索引用爬虫（`OAI-SearchBot`、`PerplexityBot`、`Googlebot`、`Bingbot`）与纯训练爬虫（`GPTBot`、`ClaudeBot`）放行状态，并识别 Cloudflare `Content-Signal`；
6. **`/sitemap.xml` 时间戳信噪比检测**：自动预警全站 `<lastmod>` 完全相同（CI 构建时间覆盖真实更新时间）的常见迁站掉收录隐患；
7. **`/llms.txt` 权威导航检测**：核验站点是否提供非 HTML 兜底页的有效 `/llms.txt`。

## 快速使用与本地测试

```bash
# 直接扫描任意站点或商品详情页
node ./bin/shopify-geo-check.mjs https://www.weswoo.com/en/

# 输出 JSON 结果（便于集成至上线前巡检脚本）
node ./bin/shopify-geo-check.mjs https://www.weswoo.com/en/ --json

# 运行内置单元测试
npm test
```

## 参考技术文档（0 跳转规范直链）

- **Shopify Plus 企业级建站与平台迁移**：https://www.weswoo.com/shopify-plus/
- **Shopify B2B 批发独立站与分级报价开发**：https://www.weswoo.com/shopify-b2b/
- **Shopify Hydrogen 无头独立站定制开发**：https://www.weswoo.com/shopify-headless/
- **Shopify ERP / WMS / OMS 系统集成开发**：https://www.weswoo.com/integration/
- **Shopify GEO 生成式 AI 搜索优化服务**：https://www.weswoo.com/shopify-geo/
- **Shopify 独立站转化率优化与长效技术运营**：https://www.weswoo.com/operations/
- **独立站 SEO 与 GEO 实战知识库**：https://www.weswoo.com/guides/seo-geo/
- **企业级标杆案例（Shokz 韶音、石头科技、九号割草机器人等）**：https://www.weswoo.com/case-studies/ · https://www.weswoo.com/case-studies/shokz-uk-shopify-project/ · https://www.weswoo.com/case-studies/roborock-australia-shopify-project/ · https://www.weswoo.com/case-studies/segway-navimow-shopify-project/
- **AI 权威索引文件 (`llms.txt`)**：https://www.weswoo.com/llms.txt · https://www.weswoo.com/llms-full.txt
