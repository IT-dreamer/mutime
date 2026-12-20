# 木时 · MuTime

用户已确认：中文名称 **木时**，英文名称 **MuTime**。项目目录为 `mutime`。商标、域名与上架名称的法律可用性尚未核验。

## 产品与设计入口

- [统一产品文档 v0.6.1](01_product/PRD-v0.6.1.md)
- [原生 Figma 样例 v0.5](02_design/MuTime-macOS-v0.5.fig)
- [设计规格](02_design/DESIGN-SPEC.md)
- [界面总览](02_design/overview.png)
- [待决项与已知缺口](01_product/DECISIONS-AND-LIMITS.md)
- [交接入口](00_START_HERE.md) / [Agent 工作规则](AGENTS.md)
- [机器可读产品信息](PRODUCT.json)

这是产品设计与原型项目，不是已经实现的 macOS 应用。Figma 二进制保持原 v0.5 导出，文件名与引用已统一使用 MuTime；内部文档标题和历史节点 ID 保留，不冒充重新生成的原型。

## 目录

- `01_product/`：产品基线、待决项、验收清单。
- `02_design/`：Figma、索引、原生 PNG/SVG 与视觉规格。
- `03_assets/`：原创树渲染模块。
- `04_examples/`：长线养成网页示例。
- `05_evidence/`：验证与审查记录。
- `06_archive/`：交接包中的历史来源，原文保留。
- `07_legacy/`：本机旧工作区及迁移记录，默认不运行、不作为执行规格；不随便携 ZIP 分发。
- `tools/`：材料/素材校验与打包脚本。
- `dist/`：最新便携交接 ZIP，不是源文件。

## 校验与打包

```sh
python3 tools/validate_handoff.py
python3 tools/test_assets.py --report 05_evidence/asset-validation.json
python3 tools/package_handoff.py
```

修改有效资料后重新打包会更新清单与校验报告。原型结构校验不能替代应用测试。最新打包文件为 `dist/MuTime-agent-handoff-v0.6.1.zip`。
