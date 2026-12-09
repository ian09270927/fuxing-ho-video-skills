---
name: fuxing-ho-web-video
description: 把文章、教材和口播稿做成繁中教學或產品演示網頁，採福星何大師風格或使用者品牌，交付可修改 React 工程與錄屏指引。適合逐步講解與現場演示。
metadata:
  author: 福星何大師
  version: 0.1.0
---

# 福星何大師｜教學演示

先讀 [品牌規範](references/brand.md)。用具體例子和連續狀態變化，讓觀眾一次理解一件事；不把所有內容塞成條列簡報。使用者有其他品牌時以其要求為準。

1. 讀原始教材，保留原文來源。把內容整理為講稿和章節大綱，區分已提供事實、需要查證和示意內容。
2. 按當次授權決定是否先審稿；已要求直接實作就依可判斷的條件推進，只補問關鍵缺漏。先做一個完整章節驗證視覺與節奏，再擴充。
3. 用 `node <skill>/scripts/create-project.mjs <新目錄>` 建立寶藍金主題 React 工程，再到工程執行 npm install。需要其他主題時可使用原 `scripts/scaffold.sh`。
4. 開發每章時讀 [章節實作](references/CHAPTER-CRAFT.md)；每一步有一個教學目的與可觀察的動作，保持主體在鏡頭之間的承接。
5. 每章 `narrations.ts` 是步數和口播內容的單一來源；章節最大 step + 1 必須等於其陣列長度，在 registry 正確註冊。
6. 先完成不付費的視覺版。需要 TTS 時，整理服務與使用者接受的講稿，讀 [聲音](references/AUDIO.md)，憑據僅放環境變數。不要因為模板有音訊 runner 就自動呼叫付費服務。
7. 執行 npm run build 與 extract-narrations，檢查型別、章節和段落數。開瀏覽器檢查實際場景和鍵盤推進；具備工具時完成。
8. 交付 React 工程與啟動指令。若已備妥音訊，依 [錄屏流程](references/RECORDING.md) 使用 auto 模式；未錄屏時交付狀態必須寫「網頁演示」，不能宣稱已產生 MP4。

預設 1920×1080 舞台，畫面縮放不應改變錄製比例。新主題使用 `themes/fuxing-ho`；其他主題保留上游名稱和來源。原有模板的其他語言範例不代表對外文案可以混用簡體。

Node.js 建議 24 LTS。Windows 使用 npm.cmd／npx.cmd；選用 TTS shell runner 才需 Git Bash。上游流程保留於 UPSTREAM_SKILL.md 供查考，使用者授權與本檔的協作方式優先。

[來源與改作](NOTICE.md) · [原始 MIT 授權](LICENSE.upstream)
