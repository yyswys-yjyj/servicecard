# Operit Service Card ToolPkg

<div align="center">
    <img src="https://visitor.serveryyswys.top/cnt/servicecard" alt="服务卡片 | Service Card"></img><br>
    <i>全平台通用的服务卡片，同时支持 Operit1 和 Operit2。</i><br> 
</div>
<br>


## 项目简介
本项目是一个为 Operit AI 开发的跨平台 ToolPkg 插件。它拦截 AI 回复中的 `<servicecard>` XML 标签，解析其内部的 JSON 数据，并通过 Compose DSL 渲染成符合 Material 3 规范的精美 UI 卡片。

## 技术架构
- **渲染引擎**：Operit Compose DSL
- **模块规范**：CommonJS（纯手工挂载 `exports`，兼容 OP1/OP2 的 QuickJS 运行时）
- **子包系统**：利用 `METADATA` 注入 Prompt，指导 AI 输出合法 JSON
- **构建工具**：TypeScript + `opm build`

## 开源

该项目基于 MIT 协议开源。
开源仓库：[https://github.com/serveryyswys/servicecard](https://github.com/serveryyswys/servicecard)