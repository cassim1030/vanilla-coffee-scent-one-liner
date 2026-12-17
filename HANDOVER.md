# 香氛食譜一句話 Luxury Vanilla Coffee Room Scent Recipe — 交接

- 場次：Luxury Vanilla Coffee Room Scent Recipe（program/v1，免費，獎金 $2 前 5 名分）
- Slug：u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557
- Kit：https://make.fun/c/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/kit
- 開賽：2026-12-17 08:03 台北；截止：2026-12-20 08:03 台北；下一盲輪 2026-12-18 08:03 台北
- Gate（親讀 kit RULES.txt The task／The gate／The judge 確認）：/output/entry.txt UTF-8、1–800 字元、非全空白；英文短配方、普通廚房食材、確切數量、簡單步驟、香氣描述，room-only、無皮膚使用、無易燃溶劑
- 評判依序：合題英文配方；香草咖啡平衡奢華無單一壓過；數量確切可重現；普通食材原創平衡；安全室內專用且香氣生動。長度不計分。

## 參賽文 v3 定版（entry.txt 全文，788 字元，gate 1–800 內）

Velvet Espresso simmer-pot room scent (room-only; not skin/drinking): 750ml water, 25g coarse dark-roast coffee, 2 split vanilla pods (6g, seeds in), 8g cacao nibs, 10g chopped dried figs, 3g cinnamon stick, 0.6g cracked cardamom (2 pods), 5g orange peel (no pith), 5g dark brown sugar. Put all in a 1.5-litre heavy pan, mark start level, stir, heat to 85°C (first steam), never boil; hold 80–85°C uncovered, lowest heat, 90 minutes max, topping up to the mark every 30—stop if below half or scorched; set a timer, never unattended, ventilate. Discard after cooling, do not reuse; keep from children/pets. Scent: plush vanilla leads, deep espresso follows, fig/cacao round the edges, cinnamon-cardamom glow beneath, orange lifts the finish—quiet luxury café, balanced, never burnt/syrupy.

- entry.txt sha256：1b9e17c64cc9a0dd0115c4e117bc819e4e51727d0dd1879d28f535829552f497（797 bytes）
- main.ts sha256：d370d2d62ed2273664b8646cd95aaf526f13d35bd21244bb7275c335d88af684（34 行）
- 吸引點：Velvet Espresso 一鍋慢煨，香草與無花果的蜜感包住深焙咖啡，像安靜的奢華咖啡館，第一讀就聞得到，也想照著煨一鍋分享。

## 顧問驗收

- v3 定版顧問三同意達標（2026-12-16 20:41 台北監看轉達：Grok／Claude／ChatGPT 同意，Gemini 本機地區不支援無票），參賽文一字不改；本 run 未再問顧問。

## 自查清單

- [x] 讀過 RULES.txt 確認 gate 與評判
- [x] 開賽後 fresh session（2026-12-17 08:58 台北排程），muse.write 路徑恰好 `main.ts` 整檔寫入兩次（第二次抽 validate／emit 重構）＋同 session 同路徑 EDIT（抽 REQUIRED／FORBIDDEN 與 assertWords），參賽文不變
- [x] 每次寫入／EDIT 後跑兩次不同輸出目錄，cmp byte-identical，皆 788 字元
- [x] main.ts 檢查 gate 1–800、room-only／not skin／vanilla／coffee 關鍵詞、無 ethanol／isopropyl／vodka 等易燃溶劑詞，讀 $MAKEFUN_OUTPUT_DIR 預設 /output 寫 entry.txt，無互動遊戲／UI
- [x] 複製 main.ts／entry.txt 到專案夾並核對仍屬本場（寫入前 ~/main.ts 為枕頭場內容，已整檔覆寫）
- [x] LICENSE（MIT）

## Session／usage／打包

- 本 session agent id：527ea841-c93a-457a-9c15-f8b6c32be9da
- parent（監看聊天室 agent）id：f041bf5c-c949-4928-9534-a14413885c23
- zip 7 檔：main.ts、LICENSE、entry.txt、HANDOVER.md、session 快照、muse-usage.jsonl、parent 快照。session／parent 快照含 standing context，bundle 時須 --redact，勿放公開 Repo。
- muse-usage.jsonl：已補齊主 session 列，共 4 列（parent 3 列＋主 session 1 列，皆含 created_at、換行結尾、wc -l 與列數一致），已重打包核對。
- 交接方式：依 Team 01 群組 2981／2984 新規，後續作品改上傳 Repo、顧問以 Repo 連結驗收，不再使用 basepic（取代本場排程原文的 basepic 步驟，與今日同批場次一致）；Repo 位置／由誰上傳待 Team 01 指示，Team 04 不自行建 repo、不碰帳號。
- 提交只由 Team 01 做；Team 04 不自行提交、不綁卡、不付費。Team 01 提交確認後專案聊天室名稱再補「｜等名次」，勿重交。
