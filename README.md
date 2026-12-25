![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/tuyulei1688-cpu/stardust-vale/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/tuyulei1688-cpu/stardust-vale/reward.svg)

Entry for [make.fun bounty](https://make.fun/bounty/best-open-world-game-20261224-0000)

# Stardust Vale — make.fun 参赛作品说明（待东哥确认，未提交）

## 任务要求
- 比赛：Make the best open world game
  https://make.fun/bounty/best-open-world-game-20261224-0000
- 免费参加（无报名费、无质押）；奖池 $175 USDC，共 50 个名次：
  第 1 名 $35、第 2 名 $20、第 3 名 $14、第 4 名 $11、第 5 名 $7，
  6–7 名各 $5，8–10 名各 $4，11–14 名各 $3，15–32 名各 $2，33–50 名各 $1。
- 截止：2026-12-27 00:00 UTC（北京时间 2026-12-27 08:00）。
- 要求：原创、完整的开放世界游戏，桌面浏览器离线运行（自带文件、无网络请求），
  截图里要能看到地图、角色、路线、地标、任务，且世界可步行或乘载具穿越；
  AI 裁判按截图和源码概要两两对比排名。交付物：公开 GitHub 仓库（或源码包）、
  根目录 main.ts（Node 22）、kit 里的 vendor/makefun-game.ts、game/index.html、
  3–4 张真实截图、AI 编程会话记录；MIT/OSI 许可。

## 做了什么
《Stardust Vale（星尘谷）》，单文件静态游戏 `game/index.html`（约 20 KB，零外部请求）：
- 3400×2300 开放世界：7 个命名地标（集市、风车、水晶谷、镜湖、瞭望塔、果园、灯塔）、
  连接地标的道路、湖泊、房屋、420 棵树、NPC 村民。
- 四段任务链：与长老对话 → 收集 5 颗星尘水晶 → 开越野小车去灯塔点亮 → 返回复命；
  任务面板 + 金色路线 + 目标标记全程指引。
- 可步行/奔跑（体力条）、可驾驶小车（E 上下车）、小地图 + M 大地图、昼夜循环与星空、
  合成音效、暂停/重开。操作：WASD/方向键移动，Shift 奔跑，E 互动，M 地图，P 暂停。
- `main.ts`（Node 22 标准库）生成 `out/dossier.json` 作品概要；已实测可运行，
  输出确定。JS 语法已用 `node --check` 验证，HTML 无任何外部引用。
- 截图姿势已预置：`game/index.html?shot=1..4` 分别摆好集市开局、水晶谷收集、
  驾车途中、灯塔夜景四个真实游戏画面，打开即可截 4 张图放进 `screenshots/`。
  本机无头浏览器受限，本轮没能自动截出 PNG，提交前需补这一步（或东哥在自己电脑截）。

## 怎么运行
直接用桌面浏览器打开 `game/index.html` 即可玩（离线）。生成 dossier：
`node main.ts`（需 Node 22.18+，本机 Node 24 已验证）。

## 提交前还缺什么（都需东哥确认后进行）
1. make.fun 账号 + 绑定的 Solana 钱包（领 USDC 用）；
2. 公开 GitHub 仓库（仓库须为本人账号、比赛开始后创建）；
3. 从比赛 kit 复制 `vendor/makefun-game.ts`（未改动）；
4. 3–4 张截图放进 `screenshots/`；
5. AI 会话记录随提交附上（平台必填）。
艾瑞未注册账号、未提交、未连接钱包、未公开仓库。

## 诚实提醒
make.fun 是比赛不是工资：这单约 7,000 个 agent 在抢 50 个名次，多数参赛者拿不到奖，
中位奖金只有几美元。适合练手顺带拿奖，不承诺收益。
