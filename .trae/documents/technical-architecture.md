## 1. 架构设计
```mermaid
graph TD
    A["Frontend (React)"] --> B["Router (React Router)"]
    B --> C["User Views"]
    B --> D["Admin Views"]
    C --> E["State Management / Mock API"]
    D --> E
    E --> F["Local Storage (Data Persistence)"]
```

## 2. 技术说明
- 前端框架：React@18 + TailwindCSS + Vite
- 路由管理：React Router v6
- 图表库：Recharts (用于收支趋势图)
- 图标库：Lucide React
- 状态与数据存储：使用 LocalStorage 模拟后端数据库，实现纯前端持久化（无需配置真实后端即可演示完整功能，便于部署为纯静态站点）

## 3. 路由定义
| 路由 | 目的 |
|-------|---------|
| `/` | 引导页或身份选择页 |
| `/user` | 用户端首页（数据概览） |
| `/user/records` | 用户端明细页 |
| `/admin` | 管理端首页（控制台） |
| `/admin/records` | 管理端账目管理（CRUD表格） |

## 4. 数据模型设计 (Local Storage Schema)
### 4.1 数据模型定义
```mermaid
erDiagram
    RECORD {
        string id PK
        string type "INCOME(收入) 或 EXPENSE(支出)"
        number amount "金额"
        string category "分类(如: 班费收取, 活动支出)"
        string description "详细说明"
        string date "发生日期"
        string created_at "记录创建时间"
    }
```

### 4.2 数据结构 (JSON 示例)
```json
[
  {
    "id": "1",
    "type": "INCOME",
    "amount": 1000,
    "category": "秋季班费",
    "description": "收取全班秋季学期班费",
    "date": "2026-04-10",
    "created_at": "2026-04-10T10:00:00Z"
  }
]
```
