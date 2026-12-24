# 现代 HRMS 考勤看板 — YYC3-Modern-HRMS-Attendance-Dashboard

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Modern-HRMS-Attendance-Dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Modern-HRMS-Attendance-Dashboard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.0.1-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-69%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

现代人力资源管理系统（HRMS）考勤看板：仪表盘、每日/月度考勤、考勤修正、请假管理、员工档案、项目、开票、报表与薪资单。14 个功能模块，基于 React 18 + motion + Vite 8 + Tailwind CSS 4，演示数据纯本地。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **14 个功能模块**（`src/app/components/`，共 5646 行）：Dashboard / DailyAttendance / MonthlyAttendanceReport / AttendanceRegularization / LeaveManagement / Employees / EmployeeDetail / Projects / Invoicing / Reports / Payroll / Settings 等。
- **页面路由状态机**（`src/app/App.tsx`，97 行）：`HRMSSidebar` 导航 + 员工详情/薪资单跳转（`handleViewEmployee`/`handleViewPayslip`），`AnimatePresence` 过渡。
- **全局数据上下文**（`src/app/context/AppDataContext.tsx`）：AppDataProvider 共享员工/考勤演示数据。
- **CRUD 弹窗**：AddEmployeeModal / EditEmployeeModal / EditRoleModal / ApplyLeaveModal。
- **数据与工具**：`src/app/data/employeeData.ts` 演示数据 + `src/app/utils/` 工具函数。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["AppDataProvider 数据上下文"]
    B --> C["App 页面状态机"]
    C --> D["HRMSSidebar 导航"]
    C --> E["考勤模块组（每日/月度/修正）"]
    C --> F["员工模块组（列表/详情/弹窗）"]
    C --> G["业务模块组（请假/项目/开票/报表/薪资）"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/app/App.tsx` | 页面路由与员工/薪资单状态 |
| `src/app/context/AppDataContext.tsx` | 全局演示数据上下文 |
| `src/app/components/` | 14 个功能组件（5646 行） |
| `src/app/data/employeeData.ts` | 员工演示数据 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器演示：无账号、无上传、无追踪与遥测，员工与考勤数据均为内置演示数据。
- 无后端、无真实 PII——请勿向本演示输入真实个人数据。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-modern-hrms-attendance-dashboard/README.md) · [架构说明](./docs/yyc3-modern-hrms-attendance-dashboard/yyc3-modern-hrms-attendance-dashboard-架构说明.md) · [快速开始与构建测试](./docs/yyc3-modern-hrms-attendance-dashboard/yyc3-modern-hrms-attendance-dashboard-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-modern-hrms-attendance-dashboard/yyc3-modern-hrms-attendance-dashboard-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A modern HRMS attendance dashboard: dashboard, daily/monthly attendance, regularization, leave management, employee profiles, projects, invoicing, reports and payslips. 14 functional modules built with React 18, motion, Vite 8 and Tailwind CSS 4, with fully local demo data. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **14 functional modules** (`src/app/components/`, 5646 lines): Dashboard / DailyAttendance / MonthlyAttendanceReport / AttendanceRegularization / LeaveManagement / Employees / EmployeeDetail / Projects / Invoicing / Reports / Payroll / Settings and more.
- **Page-routing state machine** (`src/app/App.tsx`, 97 lines): `HRMSSidebar` navigation with employee-detail/payslip jumps (`handleViewEmployee`/`handleViewPayslip`) and `AnimatePresence` transitions.
- **Global data context** (`src/app/context/AppDataContext.tsx`): AppDataProvider shares employee/attendance demo data.
- **CRUD modals**: AddEmployeeModal / EditEmployeeModal / EditRoleModal / ApplyLeaveModal.
- **Data & utils**: `src/app/data/employeeData.ts` demo data + `src/app/utils/` helpers.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["AppDataProvider context"]
    B --> C["App page state machine"]
    C --> D["HRMSSidebar nav"]
    C --> E["Attendance modules"]
    C --> F["Employee modules"]
    C --> G["Business modules (leave/projects/invoicing/reports/payroll)"]
```

### Security / Privacy

- Pure browser demo: no accounts, no uploads, no tracking or telemetry — employee and attendance data is seeded demo data.
- No backend and no real PII — do not feed real personal data into this demo.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
