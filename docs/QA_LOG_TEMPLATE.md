# Review + Refine QA Log

> AI Agent 不得刪除失敗紀錄，不得用「看起來不錯」代替具體驗收。

## Asset

- Asset ID:
- Source path:
- Candidate path:
- PSD checkpoint:
- Reviewer viewport/backgrounds:

## Iteration log

| Iteration | Screenshot／證據 | 唯一被修正的缺陷 | 沒有改動的 invariants | 結果 |
|---:|---|---|---|---|
| 01 | 25% + 100% + checkerboard |  |  | REJECT / REFINE |
| 02 | 25% + 100% + scene composite |  |  | REJECT / REFINE |
| 03 | final re-review |  |  | PASS / BLOCKED |

## Scorecard

每項 `0–2` 分；任何一項為 `0` 都不可通過，總分必須至少 `18/20`。

| 項目 | 0 | 1 | 2 | 分數 |
|---|---|---|---|---:|
| 解剖／時代正確性 | 明顯錯誤 | 可接受但弱 | 清楚可信 |  |
| 縮圖輪廓 | 無法辨識 | 勉強 | 一眼可讀 |  |
| Alpha 邊緣 | 光暈／雜點 | 少量待修 | 三底色皆乾淨 |  |
| 五色系統 | 漂色 | 輕微漂色 | 完全一致 |  |
| 印刷紋理尺度 | AI 噪點 | 局部不一 | 全片一致 |  |
| 透視／地平線 | 衝突 | 小偏差 | 完整對齊 |  |
| 開／閉嘴 body lock | 全身漂移 | 局部漂移 | 只有嘴區改動 |  |
| Match Cut 對位 | 跳動 | 小於 2px | 同一像素主體 |  |
| 網頁實景合成 | 像貼紙 | 可用 | 與環境自然融合 |  |
| 技術輸出 | 尺寸／色域錯 | 可修 | 完全符合契約 |  |

## Final gate

- [ ] 已在暖骨紙 `#E7DDC6` 檢查
- [ ] 已在氧化深綠 `#244F4A` 檢查
- [ ] 已在近黑 `#111815` 檢查
- [ ] 已以 25% 檢查整體輪廓
- [ ] 已以 100–200% 檢查 alpha 邊緣
- [ ] 已在實際 Hero DOM 中截圖
- [ ] Act 3 最左／中／最右 camera position 無透明縫、補洞或重複貼圖
- [ ] 32／72／100 魚體液位、底部刻線與數值同步
- [ ] Act 2 銀帶可被看見落底並接成量表，不是兩個物件硬切
- [ ] Hero match cut 前後的 x／y／scale／rotation 誤差 ≤ 1px
- [ ] 字幕 rail 在四個 viewport 不壓魚眼、嘴、銀帶轉折或排放口
- [ ] 字幕先離場、場景再轉換；新場景建立後字幕才入場
- [ ] 已反向捲動確認動畫可逆
- [ ] 已做至少一次「匯出後重新開啟」驗證
- [ ] 沒有任何未記錄的臨時修補
- [ ] Reviewer 明確標記 PASS
