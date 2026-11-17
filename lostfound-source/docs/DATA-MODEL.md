# 数据模型（localStorage）

> 全部存在**访客自己的浏览器**里，键前缀统一 `lf_`。换浏览器/清缓存 = 数据消失，这是原型阶段的正常行为。
> 想换成真后端（Supabase / Firebase）时，只需要把 `app.js` 里的 `__lsGet / __lsSet / __lsDel / L / S` 这几个函数换掉，其余业务代码不用动。

## 键一览

| 键 | 类型 | 写入方 | 说明 |
|---|---|---|---|
| `lf_lang` | `'zh' \| 'en'` | 语言切换 | 记住上次选的语言 |
| `lf_profile_v1` | `{userId,name,dept}` | `gate.js` | 门禁提交的班级 + 姓名（`dept` = 班级） |
| `lf_items` | `Item[]` | 发布 / 认领 / 管理端 | 所有失物 & 招领条目 |
| `lf_claims` | `Claim[]` | 认领 / 报找到 / 审核 | 申领与审核记录 |
| `lf_msgs` | `Msg[]` | `pushMsg()` | 「消息」页的系统通知 |
| `lf_points` | `number` | `addPoints()` | 当前积分 |
| `lf_log` | `LogEntry[]` | `addPoints()` | 积分流水，最多留 50 条 |
| `lf_shop` | `ShopItem[]` | 管理端 | 兑换奖池 |
| `lf_rules` | `{deposit,find,volunteer,clue}` | 管理端 | 各类行为给多少分 |
| `lf_pwd` | `string` | 管理端 | 管理端口令（默认 `54088`） |
| `lf_seeded` | `'1'` | `seed()` | 是否已灌过示例数据 |
| `lf_admin` | `'1'`（sessionStorage） | `doLogin()` | 本次会话是否已过管理端口令 |

## 结构细节

### Item（`lf_items`）

```json
{
  "id": "mwkpk74awm7r",
  "type": "lost | found",
  "name": "蓝色保温杯",
  "cat": "生活用品",
  "loc": "食堂二楼",
  "desc": "蓝色杯身，有一只熊猫贴纸，杯底有轻微划痕",
  "img": "data:image/jpeg;base64,... 或 null",
  "contact": "高一3班 李明",
  "ts": 1794913701130,
  "status": "待认领 | 已认领",
  "mine": true,
  "deposited": false
}
```

- `type`：`lost` = 我丢了；`found` = 我捡到了
- `status`：审核通过 / 失主确认后变 `已认领`
- `mine`：是不是当前这位用户发的（只影响「我的发布」列表和几个按钮）
- `deposited`：`found` 且勾了「已交至招领柜」→ 给寄存积分
- `img`：**base64 存在 localStorage 里**，单张手机照片就可能 2~4 MB，容易撑爆 5 MB 配额 —— 见 KNOWN-ISSUES

### Claim（`lf_claims`）

```json
{
  "id": "abc123",
  "item": "mwkpk74awm7r",
  "itemName": "蓝色保温杯",
  "desc": "杯底有一道划痕，熊猫贴纸缺了一角",
  "by": "高一3班 王同学",
  "ts": 1794913701130,
  "status": "待审核 | 待确认 | 已通过",
  "code": "4821",
  "kind": "found-report"
}
```

- `code`：审核通过后生成的 4 位认领码（前端 `Math.random` 生成，见 KNOWN-ISSUES）
- `kind: "found-report"`：失主点「我找到了」而不是认领（不生成认领码，直接给提供线索的人加分）

### Msg（`lf_msgs`）

```json
{ "t": "你的申领已提交：蓝色保温杯", "ts": 1794913701130 }
```

### ShopItem（`lf_shop`）/ Rules（`lf_rules`）

```json
{ "id": "sp1", "name": "文具套装", "en": "Stationery set", "cost": 50 }
```

```json
{ "deposit": 5, "find": 10, "volunteer": 5, "clue": 2 }
```

- `deposit`：把捡到的东西交到招领柜
- `find`：帮失主找回（失主点「找到了」）
- `volunteer`：帮忙整理
- `clue`：提供有效线索

### LogEntry（`lf_log`）

```json
{ "ts": 1794913701130, "delta": 10, "reason": "帮失主找回" }
```

## 与真后端对接的建议映射

| localStorage | 建议表（Supabase Postgres） |
|---|---|
| `lf_items` | `items(id, type, name, cat, loc, desc, image_url, contact, created_at, status, owner_id)` |
| `lf_claims` | `claims(id, item_id, message, claimant, created_at, status, code, kind)` |
| `lf_msgs` | `messages(id, user_id, text, created_at)` |
| `lf_points` / `lf_log` | `points(user_id, balance)` + `point_logs(id, user_id, delta, reason, created_at)` |
| `lf_shop` / `lf_rules` | `rewards` / `settings`（或直接写在库里当常量） |
| `lf_profile_v1` | `profiles(user_id, name, class)` + Supabase Auth |
| `lf_pwd` | 删掉 —— 换成 Auth 角色 + RLS |
