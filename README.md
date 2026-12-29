# 北京 · AI 推理方向暑期实习目标公司

为 **Teodor Melega** 定制的求职目标清单网站。

## 如何打开
直接双击 `index.html` 即可在浏览器中打开（无需服务器、无需联网加载）。

## 每天 5 家怎么运作
- 数据在 `data.js`（`window.COMPANY_DATA` 数组，按顺序排列）。
- 页面从 `COMPANY_META.startDate` 起，**每天自动解锁 5 家**（第 1 天看前 5 家、第 2 天看前 10 家……），未到的日期显示为「🔒 即将揭晓」。
- 另有每日定时任务会往 `data.js` 里**追加 5 家新公司**，让清单持续增长。

## 每家包含
公司目标 · 创始人/核心高管（公开联系方式）· 与你简历的契合点 · 推荐理由 · 信息来源链接。

## 字段说明（新加公司时保持一致）
`name_en` / `name_zh` / `city` / `founded_year` / `category` / `founders[]`(name,title,contact,contact_note) / `goal` / `alignment` / `fit_reasons[]` / `reasoning` / `sources[]`

> 提醒：创始人联系方式只收录**公开可核查**的渠道（官网邮箱、公开 LinkedIn、招聘邮箱等），不编造个人邮箱。
