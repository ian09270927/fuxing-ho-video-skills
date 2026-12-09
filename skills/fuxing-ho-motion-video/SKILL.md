---
name: fuxing-ho-motion-video
description: 用程式製作福星何大師風格或使用者自訂品牌的圖解、動態文字、片頭與教學影片，交付 MP4 和可修改工程。適合程式動畫與有旁白解說；真人表演需另備素材。
metadata:
  author: 福星何大師
  version: 0.1.0
---

# 福星何大師｜程式影片

目標是讓觀眾看懂一個觀念、讓創作者能修改和重用工程。先讀 [品牌規範](references/brand.md)。使用者已有自己的品牌時，直接採其品牌，不強加福星署名。

## 接案與製作

- 從現有對話提取主題、受眾、長度、比例、聲音與必備素材。已知的不用重問；資訊不足時先提出具體方案，只補問會改變作品的選擇。
- 使用者要求直接做完時，依其授權進行，不額外設立逐階段核准。若要求審稿、風格稿或先預覽，遵守該停點；一般預設先開可播放工作區供查看。
- 用 [製作簡報](assets/brief-template.md) 記錄本次規格、來源與使用者指示。真實產品、數字、案例須有當次資料，命理內容區分文化理論和實證。
- 到新工作資料夾製作，保留原素材與既有工程。可用 `node <skill>/scripts/create-project.mjs <新目錄>` 建立無聲品牌片頭；需純技術 starter 時使用原 `scripts/scaffold.sh`。
- 分鏡先寫對象如何變化、觀眾理解了什麼，再安排效果；不要把每句話都換成靜止標題卡。畫面與聲音共用 `timeline.js`。
- 依 [技術契約](references/stack.md) 實作確定性 `render(t)`；同一時間重算必須相同。字型與素材就緒後才設 READY。正式跨機交付需固定可用字型及授權；內附範例使用系統字型。
- 配樂、音效、人聲分別記錄來源。口播先確認原稿與真實時長，再安排畫面；可協助寫稿，使用者接受文字後再合成，不能擅自冒充真人或把估算當逐字時間。服務由使用者選擇，不預設商業供應商。
- 自行檢查代表性靜幀和連續動作後，使用 `node <skill>/scripts/editor.mjs <工程> --size 1920x1080 --fps 30` 開工作區。使用者已明確免預覽或要求直接匯出時，可直接渲染並保留檢查。
- 匯出後以同一規格執行 inspect.mjs qa，核對尺寸、時長、fps、影格、音軌及黑幀。不得把數值通過寫成人工聆聽或創意驗收；提供成片、工程、來源與實際未檢查項目。

## 依需要讀取

- 視覺：[風格索引](references/styles/INDEX.md)、[節奏與鏡頭](references/craft.md)；只讀適合本片的風格。
- 聲音：[音樂音效](references/sound.md)、[口播與混音](references/narration.md)。
- 工作區：[預覽與匯出](references/editor.md)；本改作協作停點依使用者指示，不照搬歷史的每步硬性確認。
- 長片：[章節與快取](references/long-form.md)，上限 20 分鐘。
- 檢查：[審片](references/review.md)，技術結果和人工判斷分開交付。

## 環境

先執行 `node <skill>/scripts/setup.mjs`，需要 Node 18+、FFmpeg／ffprobe，建議 Node 24。新初始化入口不需要 Bash。Windows 使用 npm.cmd／npx.cmd；需要 shell 腳本時使用 Git Bash。工具自動處理本機 FFmpeg 字型設定，不修改系統環境變數。

上游程式與技術參考來源見 [NOTICE](NOTICE.md) 和 [原授權](LICENSE.upstream)。`UPSTREAM_SKILL.md` 僅為來源存檔，現行協作方式以本檔為準。
