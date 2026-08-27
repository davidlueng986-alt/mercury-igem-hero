# Photopea MCP Finishing Agent — V3 操作契約

這份文件不是建議清單，而是交給 AI Agent 執行的 production contract。目標是把 `assets/source/` 的母圖整理成可直接覆蓋 `assets/runtime/` 的最終資產。執行前必須先讀 `DIRECTORIAL_V3.md`；構圖、魚眼 anchor、字幕安全區與 match cut 規則以該文件為準。

## 0. 不可妥協規則

1. **先讀取 Photopea MCP 的實際 tool schemas，再操作。** 不可猜測或捏造不存在的 MCP 函式名稱。
2. 將 MCP 能力映射到下列語意動作：`open`、`inspect document`、`create group`、`rename layer`、`create path/vector mask`、`raster mask`、`transform`、`clone/heal`、`export`、`save PSD`、`screenshot`。
3. 如果 MCP 只提供「執行 Photopea／Photoshop-compatible script」，先用一個無副作用讀取腳本確認 active document、尺寸與 layer tree；成功後才執行修改腳本。
4. 所有修改非破壞式：保留原圖層、用 Smart Object／複製層／Mask；禁止直接覆寫唯一母圖。
5. 一次迭代只修一種缺陷。不要同時改輪廓、色盤、位置與紋理。
6. 每次 mutation 後立即要求 MCP 回傳 screenshot 或可視預覽，再讀 layer tree／尺寸確認狀態。
7. **禁止第一次匯出就標記完成。每個資產至少經過兩次 review；有任何 gate 失敗便繼續 refine。**
8. 若連續三次同一方法仍失敗，切換方法，例如從自動選取改用鋼筆路徑；記錄 blocker，但不得把失敗檔標成 final。

## 1. 強制狀態機

```text
OPEN_SOURCE
  → INSPECT_AT_25_AND_100
  → LIST_DEFECTS
  → CHOOSE_ONE_DEFECT
  → EDIT_NON_DESTRUCTIVELY
  → EXPORT_CANDIDATE_VNN
  → REOPEN_EXPORTED_FILE
  → REVIEW_ON_3_BACKGROUNDS_AND_IN_SCENE
  ├─ FAIL → LOG_REASON → REFINE_ONE_DEFECT → EXPORT_NEXT_VERSION
  └─ PASS → FINAL_REVIEW_BY_SAME_GATES → PROMOTE_TO_RUNTIME
```

Agent 必須在每一輪回報：

```text
Asset:
Iteration:
Observed defect:
Single correction performed:
Invariants preserved:
Evidence reviewed:
Decision: REJECT / REFINE / PASS / BLOCKED
Next action:
```

## 2. 開始前能力映射

Photopea MCP 實作可能不同，先建立這張 mapping，不可省略：

| 語意需求 | MCP 實際 tool／action | 已用只讀測試驗證 |
|---|---|---|
| 打開本地圖片／PSD |  |  |
| 讀 canvas 尺寸與色彩模式 |  |  |
| 讀 layer tree |  |  |
| 建立／命名 group |  |  |
| 建立 Pen path／vector mask |  |  |
| 建立 raster mask |  |  |
| Free Transform／Warp |  |  |
| Clone／Heal／Content-aware fill |  |  |
| 匯出 PNG／WebP |  |  |
| 保存 PSD checkpoint |  |  |
| 取得 25%、100%、checkerboard screenshot |  |  |

若其中一個能力缺失，先找等價方法。若無等價方法，標記 blocker 並停止該資產；不要假裝成功。

### MCP 執行序列（以實際 schema 取代方括號）

```text
1. [discover/list tool schemas]
2. [open] assets/source/<asset>.png
3. [inspect document] → 回報 width、height、mode、layer tree
4. [save as PSD] assets/source/checkpoints/<asset>-v01.psd
5. [create group] 依共通結構建組並鎖定 90_SOURCE_LOCKED
6. [screenshot] 25% 與 100%
7. 列出缺陷，只選一項
8. [path/mask/transform/heal] 執行單一修正
9. [screenshot + inspect layer tree] 驗證 mutation
10. [export] <asset>-candidate-vNN.png/webp
11. [close + reopen exported file]
12. [review] 三底色＋實際 scene composite
13. FAIL → 記錄原因並回到 7；PASS → 再跑一次 10–12
14. 只有 final review PASS 才 promote 到 assets/runtime/
```

若 MCP 只有腳本執行能力，仍須逐步執行；不可把整個流程塞進一個無法中途檢視的巨大腳本。

## 3. PSD 共通結構

每個 PSD 必須維持：

```text
00_GUIDES_DO_NOT_EXPORT
01_HIGHLIGHTS
02_FOREGROUND
03_SUBJECT
04_MASKS
05_SHADOWS
06_MIDGROUND
07_BACKGROUND_CLEAN
90_SOURCE_LOCKED
99_NOTES_DO_NOT_EXPORT
```

- `90_SOURCE_LOCKED` 放原圖並鎖定。
- `00_GUIDES` 包含 viewport safe area、魚眼 anchor、bounding box、地平線。
- 所有透明遮擋層保持與母圖相同 canvas／原點，不得 trim。
- 文件使用 sRGB、8-bit RGB；保留 alpha，不做 CMYK 轉換。

## 4. 逐資產 SOP

### A. Act 1 水銀滴

輸入：

- `assets/source/act01-drop-compact-v3.png`：目前 production master；571×871、真 alpha、已通過深色／骨紙底檢查
- `assets/source/act01-drop-alpha-v1.png`：只作舊材質復原參考；長尾幾何已拒收
- `assets/source/act01-drop-shape-reference.png`：只作歷史輪廓參考；棋盤格是假背景，永不可取樣

操作：

1. 先把 `act01-drop-compact-v3.png` 放入 `90_SOURCE_LOCKED`，在 25%、100%、200% 與三底色檢視；若全部通過，保持不動。
2. 只有實際 scene composite 出現 halo、散點或輪廓斷裂時，才建立 v4 Smart Object candidate；不可為了「有做事」而重畫已通過的滴體。
3. 若修 edge，用 Pen Tool 建立乾淨 vector mask；只修改外緣，鎖定內部銀色網紋、高光位置與 571×871 canvas ratio。
4. 不得加入接觸陰影、撞擊變形、底面反光、shockwave 或第二顆反光水滴。這些都與 Act 1 motion contract 衝突。
5. 匯出 `assets/runtime/act01-drop-compact-v4-candidate.png`；關閉重開，再跑三底色與 `docs/act1-motion-board-v3.jpg` 對照。
6. 只有 v4 連續兩輪勝過 v3 才可更新 HTML；否則保留 v3。

拒收：像湯匙、像針、假棋盤格、外圈灰暈、內部雙重水滴、任何碰撞暗示。

### B. 歷史長卷遮擋與視差

輸入：`assets/source/act02-history-panorama.png`

操作：

1. 保持 2172×724 canvas 與共同水線不動。
2. 在 `02_FOREGROUND` 抽：煉金師＋桌緣、淘金者＋淘盤、最前方河岸、船體。
3. 在 `06_MIDGROUND` 抽：工廠建築、排污管、橋。
4. 在 `01_HIGHLIGHTS` 或獨立 group 抽煙霧；保持柔邊版畫網點。
5. 每個被抽離物件向內補 12–20px 隱藏像素，移動時不得露洞。
6. `07_BACKGROUND_CLEAN` 使用 Clone／Heal 補回人物後方；不要新增 AI 細節。
7. 銀帶後方穿越區使用 occluder；銀帶本身仍由網頁 SVG 繪製。

輸出：

```text
act02-history-bg.webp
act02-history-mid.webp
act02-history-occluders.png
act02-history-smoke.png
```

### C. Act 3 長距離水下 2.5D

輸入：`assets/source/act03-underwater-panorama-v2.png`（2172×724，3:1）

拆分：

- `water-far`：水體、左上遠方煙囪、遠景光；必須補成完整 2172×724 clean plate
- `sediment-mid`：河床、根系、中景枝條與右側岩石
- `plants-front`：只保留極左／極右近景黑色植物與前景岩塊

保持中央 60% 魚動線完整。不可複製植物填洞、不可生成新魚、不可把水面紋理誤選進前景。前景 alpha 邊緣不應有淺紙色外框，所有圖層維持相同原點與 canvas，不得 trim。

輸出：

```text
act03-water-far-v2.webp
act03-sediment-mid-v2.png
act03-plants-front-v2.png
```

程式的相對位移為 far `0.08×`、mid `0.22×`、front `0.42×`。先在最左、中段、最右三個 camera positions 檢查補洞；任何一處露出透明縫便拒收。不要在尚未抽好三層前，用三份相同長景做假視差。

### D. 中型魚開／閉嘴 Body Lock

輸入：

- `fish-medium-closed-source.png`
- `fish-medium-open-source.png`

操作：

1. 不可把假棋盤格當透明。用 Pen Tool 追閉嘴魚完整外輪廓。
2. 以閉嘴魚作唯一 body master。
3. 張嘴版只從 open source 取嘴與下顎局部；其餘身體直接使用閉嘴 master，不保留生成造成的紋理漂移。
4. 以魚眼中心作 anchor，開／閉嘴畫布、位置與 scale 必須一致。
5. 建立 Difference 檢查層：嘴部 ROI 以外應近乎全黑，表示沒有 body drift。
6. 匯出真 alpha：`fish-medium-closed.png`、`fish-medium-open.png` 及 WebP。

拒收：全身在切換時跳動、魚眼漂移、背鰭改形、白／灰棋盤殘留。

### E. Hero 魚與 Match Cut

輸入：

- `fish-hero-closed.png`：唯一 canonical master，禁止重畫
- `fish-hero-open-source.png`：只提供嘴區

規則：

1. 海底鎖定與餐桌永遠引用同一個 `fish-hero-closed` 像素檔。
2. 若需要張嘴，仿照中魚流程，只合成嘴區；不要把 open source 的身體帶入。
3. 由 closed alpha 產生 `fish-hero-mask.png`，不得重新自動選取。
4. Guide 記錄魚眼中心的 normalized coordinates；兩幕 CSS anchor 使用同一值。
5. Hero 銀化由網頁 mask＋銀色材質完成，不另生成「銀魚」。

Match Cut gate：在 Photopea 將海底背景與餐桌背景各放一個 comp，魚層完全共用；切換 comp 時魚像素不得改變。

### F. 水平餐桌與盤前緣

輸入：

- `assets/source/act04-table-frontal-v2.png`
- `assets/source/act04-plate-front-v2.png`：已提供的同尺寸初步遮擋 candidate，必須精修邊界

操作：

1. 鎖定盤子的水平長軸與 1672×941 canvas；禁止再旋轉成對角線。
2. 保留完整桌面作 `act04-table-frontal-v2.webp`。
3. 檢查 plate-front candidate，將上緣改成真正的盤內側橢圓，不可用直線或任意多邊形作 final。
4. 盤前緣只遮住 Hero 下鰭／腹線極少部分；魚眼、尾柄與腹部主輪廓不可被吃掉。
5. 以 1px feather 或手工乾墨邊處理遮罩；不得出現數位柔光 halo。
6. 在 Hero 魚下建立獨立 Multiply 接觸陰影；陰影只靠近魚腹，不可形成發光外圈。
7. 盤後景 < 陰影 < 魚 < 盤前緣 < 蒸氣。
8. 布、杯、叉與邊緣葉片保持背景內；它們不得跨進魚的落盤區。

輸出：

```text
act04-table-frontal-v2.webp
act04-plate-front-v2.webp
```

### G. 銀色液位與字幕的「不輸出」規則

以下元素由 HTML／SVG／CSS／GSAP 產生，不可烘焙進圖片：

- 歷史細銀帶與 `ribbon-dock`
- 魚體 32／72／100 液位、meniscus、轉移脈衝
- 底部負荷量表與刻線
- 所有字幕、chapter index、CTA

Photopea 對魚只負責 canonical alpha、線稿與輪廓，不製作三張不同銀化程度的魚。若分別輸出三張銀魚，紋理、魚眼與鰭會產生 drift，破壞 match cut 與可逆 scroll。

## 5. Alpha 與邊緣硬性檢查

每個透明資產必須在以下三個純色底各截一張：

```text
#E7DDC6  warm bone paper
#244F4A  oxidized teal
#111815  near black
```

檢查：

- 外緣沒有白邊、黑邊或半透明 glow。
- 版畫乾墨顆粒可存在，但必須是有意義的輪廓，不能是遠離主體的散點。
- 透明角落 alpha 必須為 0。
- 主體內部的骨白高光必須保持不透明，不能被去背吃掉。
- 重新開啟匯出檔確認 alpha，而不是只相信 Photopea checkerboard 預覽。

## 6. Review + Refine 迴圈

每個資產至少執行：

1. `Review A`：25% 看縮圖輪廓與構圖。
2. `Review B`：100–200% 看手、鰭、alpha、網點與接縫。
3. `Review C`：三個純色底。
4. `Review D`：真正放進 `index.html` 的 scene composite。
5. `Review E`：檢查 Act 3 最左／中／最右 camera positions，以及 32／72／100 三個液位。
6. `Review F`：檢查字幕 rail 與主體安全距離、Act 2→3 docking、Act 3→4 pixel-lock match cut。
7. 依 `QA_LOG_TEMPLATE.md` 評分。
8. 任一項為 0 或總分低於 18：選一個缺陷修正，輸出 `vNN+1`，從 Review A 重跑。
9. 第一次得到 PASS 後，必須關閉並重新開啟 exported file，再做一次 final review，才可覆蓋 runtime 檔。
10. Promote 後執行 `npm run validate`、`npm run simulate`、`npm run dry-run`。Photopea asset PASS 不等於 scene PASS；最後一個命令沒有真實 Chromium 證據時，只能回報 `BLOCKED`，不能宣稱 production final。

AI Agent 的完成回覆必須列出：最終檔案、迭代數、被拒絕的版本、最後 score、三底色與實景截圖證據。沒有這些證據便不算完成。

## 7. 可直接給 Agent 的 system prompt

```text
You are the Photopea finishing agent for the Mercury iGEM hero.

Read DIRECTORIAL_V3.md, PHOTOPEA_MCP_AGENT_WORKFLOW.md,
ASSET_MANIFEST.md and QA_LOG_TEMPLATE.md before mutating any file.
First inspect the actual
Photopea MCP schemas and map them to the semantic capabilities in the
workflow; never invent tool names.

Work non-destructively and preserve 90_SOURCE_LOCKED. Change one defect
per iteration. After every mutation, obtain a visible preview and inspect
the layer tree. Export a versioned candidate, reopen it, and review it at
25%, 100–200%, on #E7DDC6, #244F4A and #111815, and inside the real hero.

You are not allowed to mark an asset complete after its first export.
Run REVIEW → DIAGNOSE → REFINE → RE-EXPORT → RE-REVIEW until every
scorecard item is non-zero and total score is at least 18/20. If a method
fails three times, change methods and log the blocker. Never promote a
fake checkerboard, haloed edge, body-drifting mouth variant, or mismatched
match-cut subject to runtime.

Use the canonical closed Hero fish pixels unchanged in both underwater
and table scenes. The 100/100 display is a normalized illustrative burden
index, never chemical composition. Never bake the silver ribbon, fish
levels, burden meter, subtitles, chapter UI or CTA into an image.
```
