# Project Technical Specifications (V1.1)

## 1. Project Overview & Identity
* **Project Name**: **BizCard Architect SaaS** (企业级电子名片构建平台)
* **Core Value**: 为企业提供一站式、可视化的全员电子名片管理与设计解决方案。
* **Target Audience**: 企业管理者、HR、行政人员 (ToB)。

## 2. Technology Stack (Frozen)
* **Build Tool**: Vite (Latest Stable)
* **Framework**: React (Functional Components + Hooks)
* **Language**: TypeScript (Strict Mode)
* **Styling**: Tailwind CSS v4.1 (Dynamic styling via CSS Variables & inline styles)
* **Routing**: React Router DOM
* **State Management**: Zustand (With specialized Canvas Slices)
* **Drag & Drop Engine**: **@dnd-kit/core** & **@dnd-kit/sortable** (Chosen for headless architecture and accessibility)

## 3. Architecture & Directory Structure
**Pattern**: Technical Layering (Modified for Complexity)

```text
src/
├── components/
│   ├── canvas/          # [Feature B] Canvas specific components (Renderers, Draggables)
│   ├── properties/      # [Feature B] Right-side control panels
│   ├── ui/              # Dumb UI (Button, Slider, ColorPicker)
│   └── ...
├── hooks/               # Custom Hooks
├── layouts/             # MainLayout (Sidebar + Header + Content)
├── pages/
│   ├── EditorPage/      # [Feature B] The main drag-drop workspace
│   └── DashboardPage/   # [Feature A] Employee list management
├── store/
│   ├── useCanvasStore.ts # Core logic for the editor (Undo/Redo, Selection, JSON Tree)
│   └── ...
├── types/
│   ├── canvas.ts        # The JSON Schema definitions for the card
│   └── ...
└── ...
```
## 4. Coding Standards & Guidelines
### 4.1 TypeScript Rules
No any: Explicitly define generic types or use unknown with type guards.

Props Interface: Every component must export its Props interface.

Null Safety: Strict null checks enabled. Use Optional Chaining (?.) and Nullish Coalescing (??).

### 4.2 Component Design Patterns
Logic Separation:

UI components (components/ui) must be pure (receive props, emit events).

Business logic must be encapsulated in Custom Hooks (hooks/) or Zustand Stores.

Style Composition: Use clsx or tailwind-merge for dynamic class names.

Mobile First: Write Tailwind classes for mobile first, then md:, lg: modifiers.

### 4.3 State Management (Zustand)
Atomic Stores: Split stores by feature (e.g., useAuthStore, useTaskStore) rather than one giant object.

Actions inside Store: State manipulation logic resides inside the store actions, not in the component.

## 4. Key Features & Business Logic 
Feature A: Enterprise Card Management (The Admin Panel)
Batch Operations: Bulk import/export of employee data.

Role-Based Access: Distinguish between Super Admin (Design + Data) and HR (Data only).

Feature B: Visual Card Canvas (The Core Complexity)
Architecture Pattern: Schema-Driven Rendering (SDR). The UI is a pure function of a JSON Tree.

Component Lifecycle:

Left Panel (Toolbox): Source of component templates.

Center (Canvas): Renders the JSON Schema simulating a mobile viewport (375px width).

Right Panel (Inspector): Modifies the properties of the selected node in the JSON Schema.

Sync Strategy: The "Save" action serializes the JSON State -> String -> Backend. WeChat Mini Program deserializes String -> Native View/Webview.

Feature C: Deployment & Synchronization
Versioning: Support multiple layout versions (Draft vs. Published).

Preview: Real-time rendering match between Web Canvas and Mobile View.

## 5. Data Schema Standards (Preview)
Coordinate System: Flexbox-based (Vertical Stack) to ensure mobile responsiveness (Not absolute positioning).

Unit System: px for editor, converted to rpx or rem for output.

以防你忘记我前面的约定，我不是让你直接帮我搭建一个项目，只是希望你记住我的项目框架，一步一步，慢慢的拆分讲解每一块小功能应该如何搭建，我希望通过这一次从0到1的项目搭建精通熟悉企业级项目开发流程和逻辑思维以及框架搭建思路