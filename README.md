# Mercury — iGEM Wiki Hero V3

一套以 1955–1962 年代科學編輯版畫為視覺語言的汞污染 Hero 原型。內容包含：

- 已生成並篩選的無損母圖與壓縮 runtime 資產
- 單一 pinned `ScrollTrigger` 敘事時間軸
- 1.86 秒無碰撞落滴、連續推入滴體、銀面揭示、歷史長卷、食物鏈、液位填充與餐桌 Match Cut
- 歷史細銀帶落底並接成 Act 3 相對負荷量表
- 2172×724 連續水下長景；魚進入跟拍區後由世界向左移動
- 32／72／100 normalized burden 液位、meniscus 與吞噬轉移脈衝
- 水平近正面餐盤、同一 Hero DOM 像素鎖定、盤前緣遮擋
- 固定 editorial 字幕 rail 與有因果的水位／墨洗轉場
- 獨立的非 scrub 捕食轉移動畫與單向鏡頭慣性；沒有循環式 camera shake
- 自行託管的 Newsreader Display／Text + IBM Plex Sans 字體與 OFL 授權
- 手機裁切、無 GSAP fallback 與 `prefers-reduced-motion` 靜態版本
- 給 AI Agent 使用 Photopea MCP 的非破壞式精修 SOP
- 強制 review → diagnose → refine → re-review 驗收迴圈

## 快速預覽

在 `mercury-hero/` 目錄啟動任何靜態 HTTP server，例如：

```bash
python3 -m http.server 4173
```

打開 `http://localhost:4173/`。

驗證命令：

```bash
npm run validate
npm run simulate
npm run dry-run
```

`simulate` 不需要瀏覽器，會輸出 Act 1 時間曲線與六項硬門檻；`dry-run` 需要已安裝 Playwright Chromium，會自動截取 desktop、mobile、reduced-motion 與 13 個 scroll 節點。Agent 不得跳過 `dry-run` 便宣稱完成真機驗收。

目前 `index.html` 使用固定版本的 GSAP CDN 作示範。正式 iGEM wiki 建議依當屆規則將 `gsap.min.js` 與 `ScrollTrigger.min.js` 自行託管，再把兩個 `<script>` 路徑改成本地檔案。

## 專案結構

```text
mercury-hero/
├── index.html
├── src/
│   ├── mercury-hero.css
│   └── mercury-hero.js
├── assets/
│   ├── source/       # 無損母圖與 Photopea 精修來源
│   └── runtime/      # 網頁目前直接引用的壓縮資產
└── docs/
    ├── ASSET_MANIFEST.md
    ├── DIRECTORIAL_V3.md
    ├── PHOTOPEA_MCP_AGENT_WORKFLOW.md
    ├── TASTE_UPGRADE_RECOMMENDATIONS.md
    ├── QA_LOG_TEMPLATE.md
    ├── QA_REPORT_V3.md
    ├── act1-motion-board-v3.jpg
    ├── act3-level-review-board-v2.jpg
    └── act4-matchcut-review-v2.jpg
```

## 動態結構

Act 1 是 3.66 秒的 real-time 開場；落滴於 1.86 秒完成，接著進行 1.32 秒 optical push-in。沒有撞擊、squash、bounce 或白閃。主 ScrollTrigger 約為 `720vh`：

| 故事段落 | Timeline 範圍 | 動態原則 |
|---|---:|---|
| 銀面揭示 | 0–12 | 黑底淡出，銀面縮小並交給 SVG 銀帶 |
| 歷史長卷 | 9–41 | 單向橫移；銀帶同步描繪 |
| 銀帶落底／入水 | 37.5–51 | 銀帶接成量表；水景由下往上覆蓋歷史 |
| 小魚累積 | 49–62 | 液位與量表到 32；魚進入鏡頭跟拍區 |
| 中魚放大 | 58–74 | 負荷升至 72；捕食轉移與克制的單向鏡頭慣性為獨立實時間軸 |
| 巨魚滿格 | 69–84 | 同一 Hero DOM 主體進場並鎖定 |
| 餐桌 Match Cut | 84–94 | 魚完全不動；墨洗交換背景，加入陰影與盤前緣 |
| 結論 | 94–100 | 鏡頭停穩後才出現文字與 CTA |

`src/mercury-hero.js` 沒有加入平滑捲動函式庫。先用瀏覽器原生 scroll＋`scrub: 0.82` 建立可預測基準；只有經實機量測確定需要時才加入 Lenis，並確保只有一個 RAF loop。

## 整合注意事項

1. 保留 `.hero-stage` 的 `isolation: isolate` 與 `overflow: clip`。
2. 不要把 Hero 魚移進 `.scene--underwater` 或 `.scene--table`；它必須是兩個背景之上的同一 DOM 節點。
3. 不要把吞噬震動寫進 scrub timeline。慢滾會把 100ms 衝擊拉成廉價慢動作。
4. 不要把 UI、標籤或百分比烘焙進圖片。
5. `100 / 100` 是相對負荷指標，不是魚體汞含量百分比。
6. Photopea 精修後可用相同檔名覆蓋 `assets/runtime/`，不必改動畫程式。
7. Act 3 的主移動是 `.underwater-world` 向左；不要把三條魚重新改成橫跨整個 viewport。
8. `assets/archive-v1/` 保存舊版長尾水滴、水下背景與斜向餐盤，不應重新接回 production。
9. `.mercury-drop` 已鎖定為 `act01-drop-compact-v3.webp`；不得換回長針形 v1，也不得加入碰撞變形。
10. 顯示字使用 Newsreader Display 300；UI、量表與標記使用 IBM Plex Sans。不要再換成泛用「精品感」Didone＋Inter 模板組合。

## 上線前性能門檻

- 首屏 preload 顯示字、UI 字、水銀滴、銀面、歷史長卷與 Hero 魚；其餘圖片由瀏覽器正常排程。
- PNG 是 alpha fallback／Photopea 來源，不應全部預載；以 `scripts/validate-assets.mjs` 的實際輸出為準，不在文件硬寫可能過期的 payload 數字。
- 以 1366×768、1920×1080、390×844、430×932 測試。
- Chrome Performance 主要捲動段應維持接近 60 fps；中階手機至少 45 fps。
- 若掉幀，先減少粒子與全畫面濾鏡，不要先降低主圖清晰度。
- `will-change` 只應在實測掉幀後短暫套用到正在移動的 world／fish，不要套在 `body` 或所有圖層。

## 科學敘事

推薦結尾文字：

> The meal changes. The mercury remains.  
> Methylmercury accumulates in fish tissue and is not removed by ordinary cleaning or cooking.

避免使用 `The fish is 100% mercury` 或 `heavy-metal bond`；視覺銀化是敘事隱喻，量表必須標示為 normalized illustrative index。
