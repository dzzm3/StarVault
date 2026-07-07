# StarVault · 星穹视界

<p align="center">
  <strong>数据如星辰般浩瀚，一览无余</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/StarVault-星穹视界-45d9ff?style=for-the-badge" alt="StarVault">
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/Vue-3.5-4fc08d?style=flat-square&logo=vuedotjs" alt="Vue 3">
  <img src="https://img.shields.io/badge/ECharts-6.1-aa344d?style=flat-square" alt="ECharts">
</p>

---

## 📖 项目简介

**StarVault（星穹视界）** 是一个开源的、面向教学的数据可视化大屏项目。

无论你是前端新手、数据工程师，还是对可视化感兴趣的产品经理——这个项目会带你从 0 到 1，亲手搭建一个专业、美观的数据大屏。

> 从一行 `npm run dev` 开始，到一张满血的大屏为止。

## 🎯 项目目标

- 🛠️ **从零开始** — 环境搭建 → 布局 → 图表 → 交互，每一步都有文档
- 🎨 **专业级设计** — 深色科技风 + 国风蓝配色，参考真实大屏项目规范
- 📊 **真实场景** — 模拟真实业务数据（访问量、转化率、系统状态等），贴近实际工作
- 🔌 **双数据模式** — 默认 Mock 数据开箱即用，一键切换真实 API
- 🚀 **渐进式学习** — 从简单图表到复杂交互，循序渐进的代码组织

## 🗺️ 学习路线

| 阶段 | 内容 | 关键文件 |
|------|------|----------|
| ① 基础搭建 | 项目工程化、大屏 16:9 自适应布局 | `BigScreenLayout.vue` |
| ② 核心组件 | 标题栏、指标卡片、面板容器 | `ScreenHeader` / `MetricCard` / `BasePanel` |
| ③ 图表实战 | ECharts 柱状图、折线图、饼图、雷达图、关系图 | `charts/` 目录 |
| ④ 数据层 | Mock 数据（MSW）、Service 层抽象、Pinia 状态管理 | `mocks/` / `services/` / `stores/` |
| ⑤ 进阶 | 数据源无缝切换、E2E 测试、性能优化 | `dataSource.ts` / `tests/` |

## 🧱 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue 3 (Composition API) | ^3.5 |
| 语言 | TypeScript | ~6.0 |
| 构建 | Vite | ^8.1 |
| 图表 | ECharts | ^6.1 |
| 状态管理 | Pinia | ^3.0 |
| HTTP | Axios | ^1.18 |
| Mock | MSW (Mock Service Worker) | ^2.14 |
| 测试 | Vitest + Playwright | — |
| 代码规范 | ESLint + Prettier + Stylelint | — |

## 🚀 快速开始

```bash
# 克隆项目
git clone https://github.com/DaPengRuYi/StarVault.git

# 进入目录
cd StarVault

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 `http://127.0.0.1:10001`，即可看到完整的大屏页面。

### 切换数据源

项目默认使用 **Mock 数据**，无需后端即可运行。如果需要接入真实 API：

```bash
# 方式一：通过环境变量
VITE_DATA_SOURCE=api npm run dev

# 方式二：创建 .env 文件
echo "VITE_DATA_SOURCE=api" > .env
```

## 📂 项目结构

```
StarVault/
├── public/                  # 静态资源（favicon、MSW worker）
├── src/
│   ├── app/                 # 应用入口（main.ts、App.vue、全局样式）
│   ├── assets/              # 图片、字体等静态资源
│   ├── charts/              # ECharts 图表组件
│   │   ├── BarRankingChart.vue      # 柱状图（数据排行）
│   │   ├── LineTrendChart.vue       # 折线图（趋势分析）
│   │   ├── PieStatusChart.vue       # 饼图（状态分布）
│   │   ├── RadarAbilityChart.vue    # 雷达图（能力评估）
│   │   └── DataHubChart.vue         # 关系图（数据中枢）
│   ├── components/          # 通用 UI 组件
│   │   ├── ScreenHeader.vue         # 顶部标题栏
│   │   ├── MetricCard.vue           # 指标卡片
│   │   └── BasePanel.vue            # 面板容器
│   ├── layouts/             # 布局组件
│   │   └── BigScreenLayout.vue      # 大屏 16:9 自适应布局
│   ├── logs/                # 日志工具
│   ├── mocks/               # MSW Mock 数据和 Handler
│   ├── services/            # 数据服务层（API + Mock 双模式）
│   ├── stores/              # Pinia 状态管理
│   ├── tests/               # 单元测试 + E2E 测试
│   ├── types/               # TypeScript 类型定义
│   ├── utils/               # 工具函数（格式化、自适应）
│   └── views/               # 页面视图
│       └── DashboardView.vue         # 大屏主视图
├── docs/                    # 开发文档与提示词
├── .gitignore
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.ts
├── playwright.config.ts
└── LICENSE
```

## 📖 常用命令

```bash
npm run dev          # 启动开发服务器
npm run build        # 类型检查 + 生产构建
npm run preview      # 预览生产构建
npm run lint         # ESLint + Stylelint
npm run format       # Prettier 格式化
npm run test         # 运行单元测试
npm run test:e2e     # 运行端到端测试
```

## 💡 设计理念

### 双数据源模式

```typescript
// src/services/dataSource.ts
export function getDashboardData(): Promise<DashboardData> {
  if (import.meta.env.VITE_DATA_SOURCE === 'api') {
    return http.get('/api/dashboard')           // 真实 API
  }
  return getMockDashboardData()                  // Mock 数据
}
```

所有页面组件通过统一的 Service 层获取数据，不关心底层是 Mock 还是 API。这使得项目可以：
- **开发阶段**：无需后端，Mock 数据即开即用
- **联调阶段**：一键切换环境变量，接入真实接口
- **教学场景**：学员可以先跑起来，再逐步理解数据流

### 16:9 自适应布局

`BigScreenLayout` 组件实现了标准的 16:9 大屏适配，确保在任何分辨率下画面不变形。

## 🤝 贡献指南

StarVault 是一个教学型开源项目，欢迎所有形式的贡献：

- ⭐ **Star** 本项目，让更多人看到
- 🐛 提交 **Issue** 报告问题或提出建议
- 🔧 提交 **Pull Request** 贡献代码
- 📖 完善文档和教程

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源，可自由使用、修改和分发。

## 👤 作者

- GitHub: [@DaPengRuYi](https://github.com/DaPengRuYi)

---

<p align="center">
  <strong>✨ 星辰大海，数据为舟 — StarVault · 星穹视界 ✨</strong>
</p>
