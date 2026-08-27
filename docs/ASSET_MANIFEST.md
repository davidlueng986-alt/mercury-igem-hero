# Asset Manifest

## 美術鎖定

- 媒材：1955–1962 科學編輯石版／油墨絲網印刷
- 固定色：暖骨紙、煤黑、氧化深綠、芥末黃、限量鐵鏽紅
- 唯一例外：汞使用石墨、冷銀、骨白硬高光
- 不允許：生成文字、霓虹、鏡頭光暈、光滑 3D chrome、任意漂浮粒子、不同場景各自生成的「復古」紋理

## Source assets

| 檔案 | 尺寸 | 用途 | 目前狀態 |
|---|---:|---|---|
| `assets/source/style-bible.png` | 1536×1024 | 所有 Photopea 決策的色盤／紋理錨點 | 通過 |
| `assets/source/act01-drop-compact-v3.png` | 571×871 | 緊湊梨形水銀滴、真 alpha、乾墨銀色材質 | V3 PASS；目前 production master |
| `assets/source/act01-drop-alpha-v1.png` | 1024×1536 | 舊版真 alpha 水銀滴材質來源 | LEGACY；尾部過長，禁止直接接回 |
| `assets/source/act01-drop-shape-reference.png` | 1254×1254 | 緊湊梨形輪廓參考；背景是假棋盤格 | 僅作輪廓參考，不可直接上線 |
| `assets/source/act01-silver-surface.png` | 1536×1024 | 全銀近景與魚體銀色材質 | 通過 |
| `assets/source/act03-underwater-panorama-v2.png` | 2172×724 | Act 3 連續跟拍長景；無魚 | ✅ 2026-08-27 完成：FAR/MID/NEAR 三層拆分（v07 三機位審查）已進 runtime |
| `assets/source/act02-history-panorama.png` | 2172×724 | 煉金→淘金→工業→輪船長卷 | ✅ 2026-08-27 完成：bg/mid/occluders/smoke 四層已進 runtime |
| `assets/source/fish-small.png` | 1536×1024 | 小魚，真 alpha | 通過 |
| `assets/source/fish-medium-closed-source.png` | 1536×1024 | 中魚閉嘴母圖；假棋盤格 | ✅ 2026-08-27 完成：v02 candidate（defringe＋1px 墨暈柔邊）已進 runtime |
| `assets/source/fish-medium-open-source.png` | 1536×1024 | 中魚張嘴母圖；假棋盤格 | ✅ 2026-08-27 完成：v02 body lock（eye 錨點 Δ≤2.2px）已進 runtime |
| `assets/source/fish-hero-closed.png` | 1672×941 | 唯一 Match Cut Hero，真 alpha | 通過；禁止重畫 |
| `assets/source/fish-hero-open-source.png` | 1672×941 | Hero 張嘴來源，黑底 | 待 Photopea 局部合成；不是 Match Cut 圖 |
| `assets/source/act04-table-frontal-v2.png` | 1672×941 | 水平、近正面的空餐盤與餐桌 | V2 通過 |
| `assets/source/act04-plate-front-v2.png` | 1672×941 | 同尺寸盤前緣 alpha candidate | ✅ 2026-08-27 完成：v02 內橢圓重建已進 runtime |

V1 的 16:9 水下背景與斜向餐盤已移到 `assets/archive-v1/`，不再被 HTML／CSS／JS 引用。

## Runtime assets

程式目前直接引用下列 WebP。所有檔案都可獨立使用，不會引用假棋盤格來源。

| 檔案 | 角色 | 備註 |
|---|---|---|
| `act01-drop-compact-v3.webp` | Intro 水滴 | 571×871、真 alpha；三底色無白邊；目前 production master |
| `act01-silver-surface.webp` | 銀面／魚體銀色紋理 | 同一材質跨幕重用 |
| `act02-history-panorama.webp` | 橫向歷史舞台 | 目前為單層 fallback |
| `act03-underwater-panorama-v2.webp` | 水下 3:1 長景 | 世界向左持續平移；粒子與魚由程式疊加 |
| `fish-small.webp` | 小魚 | 真 alpha |
| `fish-medium-closed.webp` | 中魚閉嘴 | 已做機械式 alpha 預處理；Photopea 需重做 |
| `fish-medium-open.webp` | 中魚張嘴 | 已做機械式 alpha 預處理；Photopea 需 body lock |
| `fish-hero-closed.webp` | 海底＋餐桌唯一 Hero | 真 alpha，同一檔案跨幕 |
| `act04-table-frontal-v2.webp` | 水平餐桌背景 | 為側面 Hero 魚 match cut 設計 |
| `act04-plate-front-v2.webp` | 盤前緣遮擋 | 在 Hero 上方，只遮少量下鰭；Photopea 可同名覆蓋 |

同名 PNG 放在 `assets/runtime/` 作為無損 alpha fallback。正式 build 若所有目標瀏覽器確認支援 WebP alpha，可以不部署 PNG。

## 字體資產

| 檔案 | 角色 | 授權 |
|---|---|---|
| `assets/fonts/newsreader-display-light.woff2` | Hero／章節 Display 300 | OFL 1.1；見 `docs/licenses/NEWSREADER-OFL.txt` |
| `assets/fonts/newsreader-text-regular.woff2` | 敘事正文 400 | OFL 1.1 |
| `assets/fonts/ibm-plex-sans-regular.woff2` | UI／caption 400 | OFL 1.1；見 `docs/licenses/IBM-PLEX-OFL.txt` |
| `assets/fonts/ibm-plex-sans-semibold.woff2` | eyebrow／數值 600 | OFL 1.1 |

## Photopea 加強輸出契約

以下為加強版可選圖層；輸出後再依 `PHOTOPEA_MCP_AGENT_WORKFLOW.md` 接入：

```text
act02-history-bg.webp
act02-history-mid.webp
act02-history-occluders.png
act02-history-smoke.png

act03-water-far-v2.webp
act03-sediment-mid-v2.png
act03-plants-front-v2.png

fish-small-mask.png
fish-medium-mask.png
fish-hero-mask.png

act04-table-frontal-v2.webp
act04-plate-front-v2.webp
act04-contact-shadow.png
```

遮擋圖層都必須與母圖維持相同 canvas 尺寸及原點，禁止為了縮小檔案而 trim；否則 GSAP 對位會漂移。
