# 绯月契约 · CRIMSON MOON CONTRACT

一款面向女性玩家的**单机乙女向网页游戏**，宿命 / 轮回 / 重力系题材。玩家扮演第七十七代「星巫女」，在被血月诅咒的城镇「晦夜」中，与被诅咒的守夜人**夜见涟**展开一段跨越千年的爱恨纠葛。

> 全部剧情、人物立绘、场景背景均为原创，无需任何后端，纯静态网页即可运行。

---

## 游戏特色

- **精美原创美术**：男主三种表情立绘（冷漠 / 温柔 / 偏执）、两张氛围场景背景（通过 CSS 滤镜衍生出废墟、神殿、深渊、梦境等多种场景）
- **长篇剧情**：序章 + 6 章正文 + 3 类结局，共 120+ 剧情节点，14 个关键抉择
- **好感度系统**：初心 / 慕心 / 恋心三条数值条（上限 100），三项均 ≥ 80 且死兆 < 4 即可攻略成功
- **多结局**：
  - `TRUE END · 绯月之下`（攻略成功）
  - `BAD END · 未尽的轮回`（数值不足）
  - `DEAD END · 蚀的盛宴`（死兆过高 / 错误抉择，可重新开始）
- **玩家命名**：开场可自定义名字，剧情中会代入
- **音效系统**：基于 Web Audio API 合成的点击音、打字音、选择音、章节音、结局音与氛围 BGM（无需外部音频文件）。
  > 人物对话为文字形式，**无 AI 配音**。
- **存档 / 读档**：3 个手动存档位（localStorage 本地保存）
- **游戏设置**：BGM / 音效开关与音量、文字速度、字体大小、自动播放、快进、全工具入口
- **响应式适配**：完整适配手机竖屏与横屏（横屏时对话框与立绘自动重新布局）

---

## 目录结构

```
fated-bonds/
├── index.html          # 游戏入口页面
├── css/
│   └── style.css       # 全部样式（华丽界面 + 横竖屏响应式）
├── js/
│   ├── story.js        # 剧情数据（场景 / 选项 / 数值 / 结局）
│   └── game.js         # 游戏引擎（流程 / 数值 / 存档 / 音效 / 设置）
├── assets/             # 美术素材
│   ├── bg_ruins.webp      # 废墟 / 深渊 / 梦境（滤镜复用）
│   ├── bg_temple.webp     # 神殿 / 禁书库
│   ├── bg_street2.webp    # 城下町街道
│   ├── ren_base.webp      # 男主·冷漠
│   ├── ren_smile.webp     # 男主·温柔
│   └── ren_yandere.webp   # 男主·偏执
│   （另有同名 .png 原始素材作为备份，游戏实际加载 .webp）
└── README.md
```

---

## 本地运行

直接用浏览器打开 `index.html` 即可游玩。若浏览器限制本地文件访问，可启动一个静态服务器：

```bash
cd fated-bonds
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

---

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `fated-bonds`）。
2. 把本目录下**所有文件**（含 `assets`、`css`、`js` 子目录）上传到仓库根目录。
3. 进入仓库 **Settings → Pages**。
4. 「Build and deployment」中：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`，文件夹选择 `/ (root)`，点击 Save。
5. 等待几十秒后，访问 `https://<你的用户名>.github.io/fated-bonds/` 即可游玩。

> 使用命令行推送示例：
> ```bash
> git init
> git add .
> git commit -m "init: 绯月契约"
> git branch -M main
> git remote add origin https://github.com/<你的用户名>/fated-bonds.git
> git push -u origin main
> ```
> 然后在仓库 Settings → Pages 中开启 GitHub Pages 即可。

---

## 修改剧情 / 扩展游戏

所有剧情都在 `js/story.js` 的 `STORY.scenes` 中，每个场景是一个键值对：

```js
"场景ID": {
  chapter: "章节标题",        // 可选，仅章节开头场景需要
  bg: "ruins",                // 背景 key（见 STORY.bg）
  portrait: "base",           // 立绘：base / smile / yandere / 省略为无
  speaker: "夜见涟",          // 说话人（{name} 会替换为玩家名）
  text: "对话内容",
  next: "下一个场景ID",       // 普通对话的下一节点
  // 或选项场景：
  type: "choice",
  options: [
    { label: "选项文字", eff: { x:10, m:4, l:4, curse:0 }, goto: "目标场景ID" }
  ]
}
```

数值键：`x`=初心，`m`=慕心，`l`=恋心，`curse`=死兆。
特殊节点：`judge`（结局判定）、`judgeDeath`（死亡判定）。
结局：在场景上加 `ending: 'success' | 'fail' | 'death'`。

---

## 提示

- 音效与 BGM 使用浏览器 Web Audio API 实时合成，**首次点击页面后**才会开始播放（浏览器自动播放策略限制）。
- 存档保存在浏览器 localStorage，清除浏览器数据会导致存档丢失。
- 图片采用 WebP 格式（体积比 PNG 小约 93%，加载更快），需使用现代浏览器（Chrome / Edge / Safari 均支持）。
- 建议使用 Chrome / Edge / Safari 等现代浏览器游玩，以获得最佳体验。
