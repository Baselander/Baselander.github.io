# 失物回家 · Lost & Found

> 深外高中部失物招领小程序原型（纯静态版）
> A **zero-dependency, single-page prototype** for a school lost & found service — plain HTML/CSS/JS, no build step, no backend. All data lives in the browser's `localStorage`.

![status](https://img.shields.io/badge/status-prototype-yellow) ![stack](https://img.shields.io/badge/stack-vanilla%20JS-3b5bdb) ![license](https://img.shields.io/badge/license-MIT-lightgrey)

---

## 这是什么

丢东西 → 发一条「寻物」；捡到东西 → 发一条「失物招领」；失主看到后点「认领」，管理员审核通过后拿到一个 4 位**认领码**，凭码去柜子取件。捡到东西的人、帮忙提供线索的人会拿到**积分**，积分可以在「兑换」里换文具 / 校园合作点折扣 / 义工时认证。

整个项目是**给同学演示用的原型**：不需要服务器、不需要安装、双击就能跑。

## 功能一览

| 页面 | 能做什么 |
|---|---|
| 门禁 | 首次进入必须选**班级**（下拉）+ 填**姓名**，提交后进入；姓名/班级会自动填进「联系方式」这类输入框 |
| 首页 | 搜索框（支持「蓝色 杯子 食堂」这种散词）、关键词解析条、分类筛选 chips、卡片列表（示例数据 14 条：11 条招领 + 3 条寻物） |
| 发布 | 切「我丢了 / 我捡到」；拍照或从相册选图 → 本地画布分析给出**颜色 / 形状 / 主体位置**建议；常见物品快速选择；填名称/分类/地点/时间/描述/联系方式；「拾物已交至柜子」可拿积分 |
| 详情 | 图片、分类、地点、时间、描述、状态；失主可点「找到了」；认领人可提交**申领表单** |
| 消息 | 发布成功、申领提交、审核结果等系统消息（本地） |
| 我的 | 积分余额 + 积分流水；我的发布 / 我的申领（含认领码）；重置演示数据 |
| 兑换 | 用积分换奖品（默认 3 个），可在管理端增删 |
| 管理端 | 默认口令 **54088**：审核/驳回申领、下架、编辑物品、积分规则、奖品管理、导出 JSON、改口令、清空消息 |
| 语言 | 中 / EN 一键切换（文案在 `app.js` / `gate.js` 的 `I18N` 表里） |

## 目录结构

```
lostfound-source/
├── index.html      # 页面骨架（121 行）
├── styles.css      # 全部样式（约 10 KB，手机优先）
├── app.js          # 业务逻辑 + 中英文案 + 示例数据（约 76 KB）
├── gate.js         # 门禁（班级/姓名屏障）+ 身份卡 + 全局事件拦截（约 24 KB）
└── docs/
    ├── DATA-MODEL.md     # localStorage 里每个键存的是什么
    └── KNOWN-ISSUES.md   # 已知问题 & 下一步
```

> ⚠️ **加载顺序很重要**：`index.html` 先载 `app.js`，再载 `gate.js`（后者会把 `go()`、`openDetail()` 等包一层门禁判断）。

## 本地运行

**最简单**：双击 `index.html`（大部分浏览器能跑）。

**更稳**（推荐，避免 `file://` 对某些浏览器 API 的限制）：

```bash
# 任选其一，在本目录执行
python -m http.server 8080
npx serve .
```

然后打开 http://localhost:8080 。

**安卓 / iOS 演示**：把整个目录丢到手机浏览器能访问的地方（局域网静态服务器 / GitHub Pages），效果一样。

## 部署到 GitHub Pages

1. 新建仓库，把本目录四个文件（+ `docs/`）推上去
2. 仓库 **Settings → Pages → Source: Deploy from a branch → main / (root)**
3. 等 1 分钟，访问 `https://<用户名>.github.io/<仓库名>/`

> ⚠️ 免费版 Pages 需要**公开仓库**（private 仓库的 Pages 要付费）。
> ⚠️ 数据只存在**每个访客自己的浏览器**里 —— 你和同学看到的列表互不相通。这是原型阶段的设计，不是 bug。

## 数据与重置

- 所有数据在 `localStorage`（前缀 `lf_`），**换浏览器 / 清缓存就没了**
- 「我的」页最下面的 **重置演示数据** 会清掉物品/申领/消息/积分，并重新灌一份示例数据
- 想全部归零，浏览器控制台执行：`localStorage.clear()` 然后刷新
- 键与结构见 [`docs/DATA-MODEL.md`](docs/DATA-MODEL.md)

## 已知限制（先看清，别踩坑）

1. **必须是「演示原型」**：没有后端、没有登录鉴权、没有并发处理 —— 不能当真实系统上线
2. **门禁是硬屏障**：没提交班级+姓名之前，所有页面切换都会被 `gate.js` 拦掉（`go()` 直接 return），这是设计，不是卡死
3. **管理端口令在前端**：默认 `54088` 写在 `gate.js`/`app.js` 里，只能防误点，**不能防人**
4. **图片存 base64 进 localStorage**：手机拍的照片很容易撑爆 5 MB 配额，导致「保存失败」；建议后续按 800px 压缩
5. **文案表是齐的、但有硬编码中文**：`I18N` 现在中英各 268 个 key 一一对应；不过少数提示是直接写死的中文（如「口令已恢复为 54088」「出错了：…」），切到 EN 时会露出来，建议后续统一收进 `I18N`
6. 详细清单见 [`docs/KNOWN-ISSUES.md`](docs/KNOWN-ISSUES.md)

## 下一步（建议顺序）

- [ ] **接真后端**：Supabase（Postgres + Storage + Auth）/ Firebase，替换掉 `__lsGet/__lsSet`
- [ ] 图片压缩（canvas → `toBlob`，限制长边 800、质量 0.8）
- [ ] 认领码改成服务端生成 + 一次性校验
- [ ] 把 admin 口令换成真正的登录（至少 Supabase Auth + RLS）
- [ ] 扫码发布（物品贴二维码 → 手机扫码直接进入该物品详情）
- [ ] 统计看板（本周发布/找回率/热门地点）

## 许可

MIT —— 见 [LICENSE](LICENSE)。示例数据里出现的班级、姓名、地点均为演示占位，可随意替换。

## 致谢

- 原型设计 / 产品思路：SFLS 高中部失物招领小组
- 初版代码：豆包（Doubao）辅助生成，后来做了拆分（单文件 → `index.html + styles.css + app.js + gate.js`）与回归测试
- 回归验证：Electron 无头冒烟测试（门禁 → 首页 → 详情 → 发布 → 兑换，全程 0 报错）
