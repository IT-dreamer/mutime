# 原创树模块使用说明

本目录的模块从已交付的自包含 `growth-demo-v0.4.html` 恢复，而不是依赖已清理的 scratch 文件。内容为原创概念 SVG 生成代码；不含蚂蚁森林原图、纹理或模型。

## 加载顺序

1. `tree-qingye.js`：基础青野。
2. `tree-visitors.js`：鸟、兔、狐。
3. `tree-journey.js`：花果、黄金、阶段与访客叠加。

浏览器模块挂在 window；无 window 的 JS 环境挂在 globalThis。无第三方包依赖，运行环境需支持模块使用的现代 JS 特性（例如 String.replaceAll）。正式 Mac 应用是否复用 SVG 或重新生产原生素材，尚未决定。

## API

```js
TreeQingye.render(stage, health); // 完整 SVG；stage 0–4，health 0–100
TreeVisitors.render(count, golden); // SVG <g>，不是外层 <svg>；count 0–3
TreeJourney.info(rounds, species); // 阶段/解锁/下个节点等元信息
TreeJourney.render({ species: 'flower', rounds: 24, health: 100 }); // 完整 SVG
TreeJourney.render({ species: 'fruit', rounds: 48, health: 50 });
```

统一画布 viewBox 为 600×520。不要把幼苗仅等比缩小自成树；不要在多个渲染中复用/覆盖 SVG gradient ID；不要把 health 低误作成长退级。访客保留、黄金身份保留，不引入饲养操作。

## 使用边界

- rounds 与 health 的默认数值属于演示，不能直接成为生产业务规则。
- flowers/fruit 是幻想玩法类别，不承诺真实植物学准确性。
- 当前是 2.5D 矢量概念，不是可旋转的三维模型或全套正式美术资源。
- Figma 单画板 SVG 与这些可变化的树模块不是同一层级：前者包含完整界面，后者只生成树场景。
- 品牌、真实树种、生产分辨率、完整资产规范和发布授权需另行确认。

恢复的模块已通过 Node 真执行的组合生成、SVG XML、有限值、ID 与引用检查；具体结果在 `../05_evidence/asset-validation.json`。这不替代正式素材的视觉/碰撞/辅助功能验收。