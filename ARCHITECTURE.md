# B2B 室內設計報價系統 — 架構說明

## 1. 專案概述

本系統為一套 B2B 室內設計報價管理平台，協助設計公司依據空間（房間）建立、編輯報價品項，並即時計算成本、報價與利潤率。目前為 Phase 1（純前端 + Mock Data），Phase 2 規劃接入 PostgreSQL 資料庫與 AI 建議功能。

### 技術棧

| 層級 | 技術 |
|------|------|
| 框架 | Next.js 16 (App Router) |
| UI | React 19 + TypeScript 5 |
| 樣式 | Tailwind CSS 4 |
| 狀態管理 | Zustand 5 |
| 圖示 | Lucide React |
| 字型 | Noto Sans TC (Google Fonts) |
| 資料庫 (Phase 2) | PostgreSQL + uuid-ossp |

## 2. 目錄結構

```
quotation-system/
├── database/
│   └── schema.sql              # PostgreSQL DDL (Phase 2 規劃)
├── src/
│   ├── app/
│   │   ├── globals.css          # 全域樣式
│   │   ├── layout.tsx           # Root Layout (zh-TW、Noto Sans TC)
│   │   ├── page.tsx             # 首頁 → redirect 至 /projects
│   │   └── projects/
│   │       ├── page.tsx         # 專案列表頁
│   │       └── [projectId]/
│   │           └── page.tsx     # 專案報價編輯頁（主畫面）
│   ├── components/
│   │   ├── ui/                  # 通用 UI 元件
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Slider.tsx
│   │   ├── layout/
│   │   │   └── ThreeColumnLayout.tsx  # 三欄式版面
│   │   ├── sidebar/             # 左側邊欄
│   │   │   ├── LeftSidebar.tsx
│   │   │   ├── RoomOutline.tsx
│   │   │   └── AiSuggestionPanel.tsx
│   │   ├── editor/              # 中央報價編輯區
│   │   │   ├── QuotationEditor.tsx
│   │   │   ├── QuotationTable.tsx
│   │   │   ├── QuotationRow.tsx
│   │   │   ├── RoomSection.tsx
│   │   │   └── EditorToolbar.tsx
│   │   └── panel/               # 右側面板
│   │       ├── RightPanel.tsx
│   │       ├── CostSummary.tsx
│   │       ├── ProfitMarginCard.tsx
│   │       └── ProfitSlider.tsx
│   ├── data/
│   │   └── mockData.ts          # 模擬資料（專案、房間、品項）
│   ├── lib/
│   │   └── calculations.ts      # 報價計算邏輯
│   ├── stores/
│   │   ├── useProjectStore.ts   # 專案狀態 (Zustand)
│   │   └── useQuotationStore.ts # 報價品項與房間狀態 (Zustand)
│   └── types/
│       └── index.ts             # TypeScript 型別定義
└── package.json
```

## 3. 功能說明

### 專案列表 (`/projects`)
- 顯示所有專案卡片（名稱、客戶、坪數、屋況、風格）
- 點擊進入該專案的報價編輯頁

### 報價編輯頁 (`/projects/[projectId]`)
三欄式佈局：

| 區域 | 功能 |
|------|------|
| **左側邊欄** | 房間大綱導覽（RoomOutline）、AI 建議面板（AiSuggestionPanel） |
| **中央編輯區** | 以房間分組顯示報價品項表格，支援新增、編輯、刪除品項與房間 |
| **右側面板** | 成本摘要（CostSummary）、利潤率卡片（ProfitMarginCard）、目標利潤率滑桿（ProfitSlider） |

### 品項狀態
每個報價品項有三種狀態：
- `MANUAL` — 手動建立的品項
- `AI_SUGGESTED` — AI 建議的品項（Phase 2）
- `CONFIRMED` — 已確認的品項

## 4. 資料流與狀態管理

系統使用 Zustand 管理全域狀態，分為兩個 Store：

```
┌─────────────────┐     ┌──────────────────────┐
│  useProjectStore │     │  useQuotationStore    │
│                  │     │                       │
│  projects[]      │     │  rooms[]              │
│  currentProject  │     │  items[]              │
│                  │     │  activeRoomId          │
│  setCurrentProject()   │                       │
│  setTargetMargin()     │  addRoom / removeRoom │
│                  │     │  addItem / updateItem  │
└─────────────────┘     │  removeItem            │
                         │  loadMockData()        │
                         └──────────────────────┘
```

**資料流程：**
1. 進入 `/projects/[projectId]` 時，從 `useProjectStore.projects` 找到對應專案並設為 `currentProject`
2. 同時呼叫 `loadMockData()` 載入該專案的房間與品項
3. 元件透過 Zustand selector 訂閱所需狀態片段
4. `calculations.ts` 為純函式，由元件呼叫計算成本與報價

## 5. 資料模型（型別定義）

### Project
| 欄位 | 型別 | 說明 |
|------|------|------|
| id | string | 專案 ID |
| projectName | string | 專案名稱 |
| clientName | string | 客戶名稱 |
| areaPing | number | 坪數 |
| houseCondition | string | 屋況（新成屋/中古屋等） |
| style | string | 設計風格 |
| targetMargin | number | 目標利潤率 (0–1) |
| createdAt | string | 建立時間 |
| updatedAt | string | 更新時間 |

### Room
| 欄位 | 型別 | 說明 |
|------|------|------|
| id | string | 房間 ID |
| projectId | string | 所屬專案 ID |
| roomName | string | 房間名稱 |
| sortOrder | number | 排序序號 |

### QuotationItem
| 欄位 | 型別 | 說明 |
|------|------|------|
| id | string | 品項 ID |
| projectId | string | 所屬專案 ID |
| roomId | string \| null | 所屬房間 ID（null 表示全室） |
| itemName | string | 品項名稱 |
| category | string | 工程類別 |
| unit | string | 單位（坪、尺、式、組、車等） |
| unitPrice | number | 單價 |
| quantity | number | 數量 |
| status | ItemStatus | 品項狀態 |
| sortOrder | number | 排序序號 |

## 6. 核心計算邏輯

`src/lib/calculations.ts` 提供以下純函式：

| 函式 | 公式 | 說明 |
|------|------|------|
| `itemSubtotal(item)` | `unitPrice × quantity` | 單一品項小計 |
| `totalCost(items)` | `Σ itemSubtotal` | 全部品項成本總計 |
| `quotationPrice(cost, margin)` | `cost / (1 - margin)` | 依目標利潤率計算報價金額 |
| `currentMargin(cost, price)` | `(price - cost) / price` | 計算當前利潤率 |
| `formatCurrency(value)` | — | 格式化為 TWD 貨幣顯示 |

## 7. 元件架構

```
ProjectEditorPage
├── Header（專案名稱、客戶資訊、返回按鈕）
└── ThreeColumnLayout
    ├── LeftSidebar
    │   ├── RoomOutline        # 房間列表導覽
    │   └── AiSuggestionPanel  # AI 建議（Phase 2）
    ├── QuotationEditor
    │   ├── EditorToolbar      # 工具列（新增房間/品項）
    │   └── QuotationTable
    │       └── RoomSection[]  # 依房間分組
    │           └── QuotationRow[]  # 各品項列
    └── RightPanel
        ├── CostSummary        # 成本摘要
        ├── ProfitMarginCard   # 利潤率顯示
        └── ProfitSlider       # 目標利潤率調整
```

## 8. 資料庫 Schema（Phase 2 規劃）

`database/schema.sql` 定義了 PostgreSQL 表結構，與前端型別一一對應：

| 資料表 | 說明 | 備註 |
|--------|------|------|
| `project` | 專案基本資料 | UUID 主鍵、預設 margin 0.3 |
| `room` | 空間/房間 | FK → project，CASCADE 刪除 |
| `quotation_item` | 報價品項 | FK → project (CASCADE)、FK → room (SET NULL) |

Phase 2 預留：
- `pgvector` 擴充套件用於 AI 語意搜尋
- `project.embedding` 與 `quotation_item.embedding` 欄位（vector(1536)）

## 9. 開發指令

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build

# 啟動生產伺服器
npm start

# ESLint 檢查
npm run lint
```
