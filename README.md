# 福星何大師 AI 影片技能庫
### 看得懂。做得到。一起把創意做成影片。

![福星何大師程式動畫範例](docs/images/brand-intro.gif)

給 Codex、Claude Code 等支援 Agent Skills 的 AI 助手使用的**製片工作手冊、品牌規範與程式工具**。你用中文說明主題，AI 依技能寫動畫、安排畫面與聲音，再由工具輸出作品。

**免費下載、MIT 開源。** 這是技能與工具集合；需要你自己的 AI 助手和執行環境。GitHub 本身不會替你生成影片；AI 助手、配音或生圖服務可能另外收費。

## 先選你要做的事

| 技能 | 適合 | 交付 |
| --- | --- | --- |
| [福星何大師程式影片](skills/fuxing-ho-motion-video/SKILL.md) | 品牌片頭、觀念圖解、動態文字、產品介紹、教學短片 | MP4、可修改原始碼、檢查材料 |
| [福星何大師教學演示](skills/fuxing-ho-web-video/SKILL.md) | 教材、文章、口播稿、課程與產品演示 | React 網頁演示；透過錄屏取得影片 |

範例動畫為程式繪製、無聲、8 秒；文字署名不是官方圖形 Logo。品牌規範可以替換，其他創作者也能使用自己的名稱與素材。

## 安裝給 AI 助手使用

需要 Node.js 與 npm。在 Windows 請使用 `npx.cmd`：

```powershell
npx.cmd skills add ian09270927/fuxing-ho-video-skills --skill fuxing-ho-motion-video --agent codex --global
npx.cmd skills add ian09270927/fuxing-ho-video-skills --skill fuxing-ho-web-video --agent codex --global
```

macOS／Linux 把 `npx.cmd` 改成 `npx`；使用其他 AI 助手時改 `--agent` 或讓安裝器提供選項。安裝後在新的對話使用技能；**安裝技能與安裝渲染依賴是兩件事**。

[完整入門教學](docs/quickstart.md) · [不懂程式也能開始](docs/what-is-a-skill.md) · [品牌客製](docs/customize.md)

## 直接這樣說

> 使用 $fuxing-ho-motion-video，做一支 15 秒、16:9 的課程介紹。繁體中文、寶藍與金色；配樂和音效由程式合成，先給我看預覽，沒有口播。

> 使用 $fuxing-ho-web-video，把這份教材做成 5 分鐘的教學演示。每一步示範一件事，先整理講稿與大綱，不合成配音。

> 使用 $fuxing-ho-motion-video，以我的品牌名稱和配色製作 8 秒片頭，沿用這個專案的實作流程。

沒有官方標誌、真人或授權產品素材時，AI 不應自行冒充。命理內容區分傳統理論、個人詮釋與科學證據；案例、價格和教學成效使用當次可核對的資料。

## 想先跑範例

下載專案 ZIP，解壓後在專案根目錄執行：

```powershell
node skills/fuxing-ho-motion-video/scripts/setup.mjs
node skills/fuxing-ho-motion-video/scripts/create-project.mjs my-first-video
node skills/fuxing-ho-motion-video/scripts/editor.mjs my-first-video --size 1920x1080 --fps 30
```

打開終端機顯示的本機網址，播放、拖動檢查，再按「匯出影片」。預設無聲範例不需要 API Key。Node.js 建議 24 LTS，另需 FFmpeg；詳細路徑及 Windows 相容方式見[入門教學](docs/quickstart.md)。

## 開源來源與改作

本專案影片工具、動畫風格參考及網頁演示骨架，改編自 [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills)，保留原 MIT 授權。福星何大師新增繁中教學、品牌規範、程式片頭、品牌主題與 Windows 相容調整。**上游展示作品不列為本專案原創作品。**

[來源與改動明細](NOTICE.md) · [授權](LICENSE) · [第三方素材](THIRD_PARTY_NOTICES.md) · [參與貢獻](CONTRIBUTING.md) · [驗證範圍](docs/validation.md)
