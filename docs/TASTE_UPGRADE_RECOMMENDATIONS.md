# Mercury Hero V3 — 非動態品質升級清單

V3 的 motion language 已成立；下一階段不要再堆特效。高級感最容易被「字、聲、科學可信度、材質一致性與載入品質」拉高或拉垮。以下依影響排序。

## 優先矩陣

| 優先 | 項目 | 做法 | 拒收訊號 |
|---|---|---|---|
| P0 | 科學編輯 | 由隊內 wet-lab／human practices 成員逐句校對；在 CTA 後提供 methylmercury、bioaccumulation、biomagnification 的來源與更新日期 | 把 100/100 寫成化學百分比；只有情緒句、沒有來源 |
| P0 | 字體與排版 | 鎖定 Newsreader Display／Text + IBM Plex Sans；一個畫面只保留一層主標與一層 UI；英文正文 45–68 characters/line | 每 Act 換字、全大寫長句、字距過寬、用圖片文字 |
| P0 | 紙墨一致性 | 所有 scene 共用同一 paper-grain master、三種 ink density 與同一黑位；registration drift 只限背景套色，魚眼、文字、銀帶不可漂 | 每張圖顆粒尺度不同；隨機 dust overlay；黑色有四種色相 |
| P0 | Alpha／遮擋 | 每個透明資產跑骨紙、氧化綠、近黑三底色；盤前緣、人物與植物用真 occlusion 建立深度 | 白邊、灰 halo、假棋盤、前景像貼紙 |
| P1 | 聲音設計 | 預設靜音，讓使用者主動開聲；只設三層：低頻水流、遠距工業環境、單一銀質音色 motif；Act 1 推入用吸入式頻譜，不用「砰」 | 自動播放、素材庫 whoosh、每次轉場都有 hit、聲音比畫面更忙 |
| P1 | Responsive art direction | 為 16:9、4:3、9:16 各鎖魚眼 anchor、字幕 safe area 與背景 object-position；手機是重新構圖，不是等比縮小 | 魚眼／尾巴被裁、字幕壓嘴、餐盤變斜 |
| P1 | 載入與色彩 | 自託管 GSAP；預載首屏必要字與圖；圖片保存 sRGB profile；逐 viewport 量測 LCP、長任務與 dropped frames | 首屏 FOIT/FOUT、銀面先糊後跳清、全畫面 filter 長時間重繪 |
| P1 | 文案節制 | 每 Act 只回答一個問題；caption 盡量 12–22 個英文單字；讓證據圖先於解釋出現 | 文案解說動畫正在做的每件事；同時出現三段訊息 |
| P2 | 可及性 | reduced-motion 顯示完整靜態因果圖；鍵盤可達 CTA；聲音有可見開關；文字對比逐 scene 測試 | reduced-motion 只剩空白；靠顏色一項表達水銀 level |
| P2 | 來源與製作痕跡 | 在頁尾標註資料、字體授權與插畫方法；保留 versioned PSD／source，不用「AI-made vintage art」作風格說明 | 來源不可追、生成文字殘留、物件重複或解剖錯誤 |

## 最值得做的三件事

1. **做一次真正的 sound editorial，而不是加音效包。** 銀滴的聲音應是狹窄高頻慢慢展寬成水面頻譜；不能有撞擊 transient。歷史段只有遠距、低對比機械聲；食物鏈的銀色轉移可共享同一 180–220ms motif。聲音必須可關閉，且初始為 off。
2. **請一位沒看過製作過程的人做 10 秒 cold read。** 問他只回答三件事：「銀線去哪裡？魚的 100 代表甚麼？水下魚與餐盤魚是不是同一條？」任何一題答錯，先修敘事／標籤，不要加特效。
3. **做跨場景 texture audit。** 把 Act 1–4 各截一張灰階、25% 縮圖並排；檢查紙色、黑位、網點尺度、邊緣銳度與焦點密度。V3 的銀色是唯一可跨出固定色盤的材質，其他高光不得比它更亮。

## 「Non-AI-slop」驗收

- 人物手、魚鰭、魚眼、餐具與工業結構在 200% 無融化、重複或不合理連接。
- 任何長景不得用鏡像植物／重複岩石補洞；補洞要在 Photopea 以 source texture 手工 clone，並跨三個 camera positions 檢查。
- 每個 scene 只有一個 intentional imperfection，例如乾墨邊或輕微套色偏差；不要同時疊紙紋、刮痕、漏光、灰塵、halftone、vignette。
- 文字、數值、銀帶、level、CTA 全由 DOM／SVG／CSS 產生，絕不交給 image model。
- 銀化仍保留魚的線稿與解剖；不能變成通用 chrome fish。

## Release review loop

每次升級只選上表一列，完成後依序重跑：

```text
SCIENCE PROOF
→ TYPE PROOF
→ 3-BACKGROUND ALPHA PROOF
→ DESKTOP / MOBILE ART-DIRECTION PROOF
→ SOUND-OFF / SOUND-ON PROOF
→ PERFORMANCE / REDUCED-MOTION PROOF
→ 10-SECOND COLD READ
├─ 任一失敗：只記錄一個主因，修一件事，再從第一項重跑
└─ 全過：才建立 release candidate
```

Agent 每輪必須留下：版本、viewport、時間點、唯一缺陷、唯一修正、保留項、證據、PASS／REFINE／BLOCKED。沒有證據圖與實際輸出數值，不得使用「high quality」「final」「100%」等字眼。
