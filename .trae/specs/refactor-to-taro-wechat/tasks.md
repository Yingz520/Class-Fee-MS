# Tasks
- [x] Task 1: 初始化 Taro 依赖与构建配置
  - [x] SubTask 1.1: 在项目中安装 Taro 相关核心依赖（`@tarojs/taro`, `@tarojs/components`, `@tarojs/react` 等）及编译插件。
  - [x] SubTask 1.2: 添加 Taro 配置文件（如 `project.config.json`, `app.config.ts`）。
  - [x] SubTask 1.3: 调整 `package.json` 中的 scripts 以支持小程序编译命令。
- [x] Task 2: 适配 Tailwind CSS 到小程序
  - [x] SubTask 2.1: 安装并配置 `weapp-tailwindcss` 及相关 PostCSS 插件。
  - [x] SubTask 2.2: 验证全局样式及原子类在小程序环境下的编译产出。
- [x] Task 3: 重构路由与入口文件
  - [x] SubTask 3.1: 移除 `react-router-dom`，根据 Taro 规范将原路由转换为 `app.config.ts` 中的 `pages` 配置。
  - [x] SubTask 3.2: 将 `App.tsx` 和 `main.tsx` 重构为 Taro 的 `app.ts` 或对应入口格式。
- [x] Task 4: 替换图表组件 (Recharts -> 小程序图表)
  - [x] SubTask 4.1: 移除 `recharts` 依赖。
  - [x] SubTask 4.2: 集成 `echarts-for-weixin` 或兼容 Taro 的 Echarts 封装库，重构图表相关的展示组件。
- [x] Task 5: 全局替换 DOM 标签为 Taro 组件
  - [x] SubTask 5.1: 将 `src/components/` 目录下的所有 `div`, `span`, `button` 等标签替换为 `View`, `Text`, `Button`。
  - [x] SubTask 5.2: 将 `src/pages/` 目录下的所有页面标签替换为 Taro 组件。
- [x] Task 6: 编译与功能自测
  - [x] SubTask 6.1: 运行小程序编译命令，修复所有的类型、语法和模块解析报错。
  - [x] SubTask 6.2: 确认生成的产物结构符合微信小程序规范。

# Task Dependencies
- [Task 2] depends on [Task 1]
- [Task 3] depends on [Task 1]
- [Task 4] depends on [Task 1]
- [Task 5] depends on [Task 3]
- [Task 6] depends on [Task 2], [Task 3], [Task 4], [Task 5]