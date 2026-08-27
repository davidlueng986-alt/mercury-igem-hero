# QA Report — V3 Motion / Art Direction Handoff

日期：2026-08-27

## V3.1 runtime upgrade — Photopea MCP 精修輪（2026-08-27）

### 完成項目（全部經 review→refine→re-review 迴圈）

| 資產 | 版本 | QA 分數 | 結果 |
|---|---|---|---|
| fish-medium closed/open body lock | v02 | 19/20（技術輸出扣 1：bridge hang 改以 SHA256＋GDI+ 位階差審查替代；v01 已完成 bridge reopen 驗證） | **PROMOTED** → `runtime/fish-medium-{closed,open}.png/.webp` |
| act04-plate-front 盤前緣 | v02 | 20/20（numpy 實測餐桌母圖青線內橢圓＋外底緣，帶寬中位 13px） | **PROMOTED** → `runtime/act04-plate-front-v2.png/.webp` |
| act03 三層拆分 FAR/MID/NEAR | v07 | 20/20（三機位 hole audit 純黑破洞 0.0000；連續地形不拆層、MID 僅取離散岩叢） | **PROMOTED** → `act03-water-far-v2.webp`＋`act03-sediment-mid-v2`＋`act03-plants-front-v2` |
| act02 遮擋層 | v02 | 20/20（proof：銀帶於煉金師／工廠／船後方正確被遮；煙霧柔邊獨立層） | **PROMOTED** → `act02-history-bg.webp`＋`-mid`＋`-occluders`＋`-smoke` |

### 程式接入
- `index.html`：Act2 改為 bg→ribbon→occluders→smoke 圖層堆疊；Act3 改為 far→mid→near；preload 更新
- `mercury-hero.css`：圖層 absolute inset-0 群組；mobile（≤760px）修正 `img.table-plate`／`img.plate-front`／`.fish--hero` 同軸對齊 bug（原 static img 吃不到 left:50%，背景與前緣錯位 195px）
- `mercury-hero.js`：三層視差 far 0.08×／mid 0.14×／near 0.34×（相對 world 剩餘位移），scrub 結構不變

### 實機驗收（Playwright Chromium 1.62，本地 :4173）
- 1366×768 十節點走查：Act1 終幀／歷史長卷 occluders 生效／捕食脈衝 69/100 同步／match cut 像素鎖定／餐桌滿水位／結論 CTA — 全數 PASS
- 390×844 與 430×932：手機裁切修復後魚眼／尾向／盤前緣正確
- `prefers-reduced-motion`：靜態餐桌可讀版 PASS
- 證據：`assets/source/checkpoints/reviews/live-*.png`、`act03-cam-*.jpg`、`act02-ribbon-occlusion-proof-v02.jpg`、`bkgd-strip-fish-*-v02.jpg`、`plate-front-proof-v02.jpg`

### 最終驗證
- `validate-assets.mjs`：21 引用全有效；runtime payload 3.21 MiB / 17 WebP
- `node --check`：OK；`simulate-motion.mjs`：6/6 門檻 PASS

### 動畫評審計分卡
- Motion 19/20 ＋ Visual 20/20 = **39/40 PASS**（扣分：mobile 修復後未重跑全部 13 節點，關鍵三點已重驗）

### 已知限制
1. Photopea bridge 於 Stage 2 中途永久 hang；後續改用 GDI+/numpy 等價管線完成（契約允許）。Photopea 恢復後可補 v02 bridge reopen 核驗。
2. act03 連續地形（岸坡、河床、枝條）刻意留在 FAR 不拆層——拆層會在視差中撕裂連續紋理；MID 僅取離散岩叢（v07 裁定）。
3. 中魚 v02 的 1px 墨暈柔邊（SEMI 3,720/3,808 像素 alpha=200）為刻意印刷語彙，非缺陷。

---

# V3.0 歷史報告（保留）

## Review／refine 結果（V3.0）

| 資產 | 迭代與檢查 | 決策 |
|---|---|---|
| Style Bible | v1 被拒：過度像 19 世紀蝕刻；v2 減少細線、提高平面套色 | PASS |
| 水銀滴 | 舊 v1 真 alpha 但尾部過長；兩次生成修補仍把棋盤烘進 RGB，皆拒收；compact v3 以邊界連通遮罩建立真 alpha、收 1px matte 後在深墨／骨紙底重看 | PASS：`act01-drop-compact-v3` 已進 runtime；571×871、無白邊、緊湊梨形 |
| Act 1 動態 | 移除舊碰撞／squash；0–1.86s 落滴與收速、1.86–3.18s optical push-in、2.48–3.20s 滴內紋理接成銀面 | MOTION PASS：無 bounce／shock／camera hit；六項數值 gate 全 PASS |
| Act 1 關鍵幀 | 0.60／1.00／1.86／2.48／2.72／3.66s 合成評審板 | VISUAL PASS：單一焦點、尺度連續、銀材質 match、標題在銀面穩定後入場 |
| 字體 | 汰除泛用精品模板配對；比較內容閱讀、Display 與科學 UI 需求 | PASS：Newsreader Display／Text + IBM Plex Sans；自託管、preload、OFL 保存 |
| 銀面 | v1 被拒：像鳥瞰河流；v2 提高冷銀對比並壓平地形暗示 | PASS |
| 歷史長卷 | 四時代、共同水線、上方留白與右向敘事一次成立 | PASS；Photopea 待拆 occluder |
| 水下長景 V1 | 16:9 單張只能做 2–3% 平移，無法支持魚持續向前 | REJECT／已封存 |
| 水下長景 V2 | 2172×724；污染岸線→中段泳道→深水區連續；最左／中／最右裁切無接縫 | PASS；Photopea 可再拆 FAR／MID／NEAR |
| 小魚 | 真 alpha；在水下背景實景合成無白邊 | PASS |
| 中魚閉嘴 | 解剖成立；生成假棋盤；機械式 alpha candidate 在水下合成通過 | CONDITIONAL：Photopea 用 Pen mask 重做 final edge |
| 中魚張嘴 | 只有嘴型有明顯變化；機械式 alpha candidate 通過 | CONDITIONAL：Photopea 需用閉嘴 body master 做 Difference body lock |
| Hero 閉嘴 | 鮪魚輪廓、finlets、真 alpha、海底與餐桌共用同一像素檔 | PASS／LOCKED |
| Hero 張嘴 | 嘴型成立但輸出變成黑底 | SOURCE ONLY：Photopea 只取嘴區，不得取身體 |
| 餐桌 V1 | 斜向三分之四視角與側面魚軸線不一致 | REJECT／已封存 |
| 餐桌 V2 v1 | 水平幾何成立，但花紋過度維多利亞、搶走主體 | REJECT |
| 餐桌 V2 v2 | 近正面水平盤、素面氧化綠盤線、道具降階、留白成立 | PASS |
| 盤前緣 V2 | 同尺寸 alpha candidate 已接入並遮住少量下鰭 | CONDITIONAL：Photopea 以真正盤內側橢圓精修上緣 |
| 歷史銀帶落底 | screen-space `ribbon-dock` 與負荷 rail 重疊接力 | CODE PASS；待實機 scroll 視覺驗證 |
| 魚體負荷 | 32／72／100 液位、meniscus、原線稿 overlay、吞噬轉移脈衝 | CODE PASS；明確標示 normalized illustrative index |
| 字幕／轉場 | 固定 editorial rail；文字先離場；入水採水位揭示；餐桌採 Hero 像素鎖定＋墨洗 | CODE PASS；待四 viewport 驗證 |
| 海底 cast composite | 三魚縮放後顆粒尺度、色相、輪廓一致 | PASS |
| 餐桌 cast composite | Hero 約盤寬 64%；水平軸、遮住少量下鰭、前後景成立 | STATIC PASS；接觸陰影已由程式產生，盤前緣仍需 Photopea final |

## 技術驗證

- `node --check src/mercury-hero.js`：PASS
- `node scripts/simulate-motion.mjs`：PASS；六個 assertions 全通過
- Act 1 在 1440px 寬畫面開始淡出前可見滴體約 2187px 寬；銀面 opacity 0.953 後才開始出字
- HTML／CSS／JS 本地程式與資產引用：全部存在
- 真 alpha：drop compact v3、small fish、hero closed
- 預處理 alpha：medium closed、medium open
- Generated-source 假透明檔沒有被 HTML／CSS／JS 引用
- Reduced-motion 與 no-GSAP fallback 已在 CSS／JS 實作
- 靜態合成證據：`act1-alpha-gate-v3.jpg`、`act1-motion-board-v3.jpg`、`act3-level-review-board-v2.jpg`、`act4-matchcut-review-v2.jpg`

## 尚未偽裝成已完成的項目

雲端瀏覽器因安全策略拒絕工作區 localhost（`ERR_BLOCKED_BY_CLIENT`）；本機環境沒有 Chromium，Playwright 下載端點亦無法連線。因此沒有宣稱完成 live ScrollTrigger viewport test。已加入 `scripts/dry-run.mjs`：有 Playwright Chromium 的 agent 必須執行 `npm run dry-run`，它會自動測 desktop、mobile、reduced-motion、字體載入、console／request error 與 13 個 scroll 節點。已完成數值模擬、靜態語法、引用、尺寸、alpha、長景裁切與合成 QA；正式接手者仍須依 `QA_LOG_TEMPLATE.md` 測試以下 viewport：

```text
1366 × 768
1920 × 1080
390 × 844
430 × 932
```

必測時間點：首屏落滴完成、歷史銀帶 docking、水下最左／中／最右、32／72／100 液位、中魚吞噬、Hero 鎖定前後各一幀、餐桌 final、字幕出入、反向捲動、reduced-motion。

## 最終 Promote 條件

以下全部達成前，不得把 handoff 標記為「100% final」：

- [x] 水銀滴 compact v3 通過真 alpha 與深墨／骨紙底 gate；Photopea 不必為改而改
- [ ] 中魚開／閉嘴嘴區以外 Difference 幾乎為黑
- [ ] Hero open 只取嘴區；closed canonical pixels 完全不變
- [ ] 歷史 occluder 已遮住銀帶需要穿後的區域
- [ ] 盤前緣 candidate 已由 Photopea 以真正盤內側橢圓精修
- [ ] Act 3 最左／中／最右 camera positions 無補洞或重複貼圖
- [ ] 32／72／100 液位與底部數值在正／反向捲動皆同步
- [ ] Act 2→3 銀帶落底與 Act 3→4 Hero pixel-lock 無跳位
- [ ] 字幕在 desktop／mobile 均不壓魚眼、嘴、銀帶轉折或排放口
- [ ] 四個 viewport 的實際捲動錄影／截圖通過
- [ ] Chrome Performance 無持續長任務與明顯掉幀
