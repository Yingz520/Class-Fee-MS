# 使用 Taro 重构微信小程序 Spec

## Why
用户需要将现有的 React + Vite Web 前端应用适配到微信小程序平台，并选择了原生体验更好、性能更佳的“方案二”（使用 Taro 框架进行跨端重构）。这能让应用编译为真正的原生微信小程序代码，并方便后续调用微信原生 API。

## What Changes
- 引入并初始化 Taro 基础环境和依赖。
- **BREAKING**: 移除 `react-router-dom`，改用 Taro 的原生路由体系（`app.config.ts` 中的 pages 配置）。
- **BREAKING**: 移除不支持小程序的 `recharts` 库，替换为兼容小程序的图表库（如 `echarts-for-weixin` 或 Echarts-Taro）。
- **BREAKING**: 将所有的 HTML DOM 标签（如 `div`, `span`, `img`, `button` 等）替换为 Taro 提供的原生组件（如 `View`, `Text`, `Image`, `Button` 等）。
- 调整 Tailwind CSS 配置，通过 `weapp-tailwindcss` 等插件使其在小程序环境下生效。
- 重构 `src/pages` 和 `src/components` 中的所有业务代码以适配上述更改。

## Impact
- Affected specs: 微信小程序原生编译能力、多端渲染能力。
- Affected code: `package.json`, `vite.config.ts`, `App.tsx`, `main.tsx` 以及 `src/` 目录下所有的组件和页面。

## ADDED Requirements
### Requirement: 微信小程序编译支持
系统 SHALL 支持通过 Taro CLI 编译输出符合微信小程序规范的产物。

#### Scenario: Success case
- **WHEN** 开发者运行 `npm run build:weapp`
- **THEN** 生成能在微信开发者工具中正常运行的 `dist` 目录产物。

## MODIFIED Requirements
### Requirement: 路由与导航
修改现有 Web 路由方案，采用 Taro 的页面级配置与 `Taro.navigateTo` 等原生导航 API，以支持小程序的页面栈管理。

## REMOVED Requirements
### Requirement: 浏览器专属 API 与 DOM 操作
**Reason**: 微信小程序环境缺少标准的 DOM 和 BOM 对象。
**Migration**: 移除所有直接的 DOM 操作、Web 专属库，转而使用 Taro 的跨端 API 提供同等功能。