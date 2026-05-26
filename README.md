# Relay Lens

AI 中转站导航与测试平台 MVP，使用 Next.js App Router、TypeScript、Tailwind CSS 和 shadcn 风格组件实现。

## 功能

- 站点排行、筛选、排序、分页和详情页
- 模型目录与按场景/维度的 Top 5 择优推荐
- 公告流、条款、隐私说明和联系页
- 浏览器端 API Key 连通性测试器
- `/moel-select` 到 `/model-select` 的兼容重定向

## 运行

```bash
npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
```

打开 `http://127.0.0.1:3000`。

## 验证

```bash
npm.cmd run lint
npm.cmd run build
```
