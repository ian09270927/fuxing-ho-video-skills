# 從下載到第一個可播放範例

## 1. 準備環境

- AI 操作：Codex、Claude Code 或其他支援 Agent Skills 且能操作本機檔案與終端機的助手。純聊天介面可能只能產生建議，不能在你的電腦渲染。
- Node.js 建議 **24 LTS**，附帶 npm。程式影片工具最低 Node 18；新建網頁演示採較新的 Vite，請用 Node 24。
- FFmpeg 與 ffprobe，安裝後需可在終端機執行。
- Windows 只有需要使用上游 `.sh` 腳本或 TTS shell runner 時才需 Git Bash。新的程式影片初始化入口不依賴 Bash。

沒有配音或生圖需求時，不需 API Key。

## 2. 安裝技能

在終端機執行：

```powershell
npx.cmd skills add ian09270927/fuxing-ho-video-skills --skill fuxing-ho-motion-video --agent codex --global
```

要做教材網頁，再安裝 `fuxing-ho-web-video`。macOS／Linux 使用 `npx`。安裝後在新對話使用技能；若你的 AI 助手沒有自動找到它，請提供已安裝的 SKILL.md 路徑。

也可從 GitHub 的 **Code → Download ZIP** 下載，將技能資料夾完整複製到該助手的 skills 目錄。不可只複製 SKILL.md，否則工具和模板會遺失。

## 3. 安裝程式影片依賴

以下命令在下載的儲存庫根目錄執行。若已安裝為全域技能，改成該技能的實際路徑：

```powershell
node skills/fuxing-ho-motion-video/scripts/setup.mjs
```

它只在技能目錄安裝 npm 依賴和 Playwright 瀏覽器，再檢查環境；不替你安裝 Node、FFmpeg 或修改系統設定。需要網路。

## 4. 建立並預覽品牌範例

```powershell
node skills/fuxing-ho-motion-video/scripts/create-project.mjs my-first-video
node skills/fuxing-ho-motion-video/scripts/editor.mjs my-first-video --size 1920x1080 --fps 30
```

第一個命令會建立**全新的、無聲、8 秒**品牌動畫工程。目錄非空時會拒絕覆蓋。第二個命令啟動本機工作區，打開終端機印出的網址即可預覽。

修改 `my-first-video/content.js` 換文字；修改 `brand-tokens.json` 換名稱和配色。預設範例為 16:9；要改直式，需要重新排版並檢查文字，不能只改輸出尺寸。

確認畫面後，在工作區按「匯出影片」。匯出會檢查影格、尺寸、時長、黑畫面等，成功後提供下載位置。預覽、技術檢查與人工審片各有用途。

## Windows 的 FFmpeg 字型

本專案已為 FFmpeg 審片圖明確指定 Windows 系統字型，並由影片工具入口設定本機 Fontconfig。若你使用原版 shell 工具，可在 PowerShell 用包裝器：

```powershell
& ./skills/fuxing-ho-motion-video/scripts/windows-node.ps1 ./skills/fuxing-ho-motion-video/scripts/inspect.mjs qa my-first-video/out/final.mp4 --expect-size 1920x1080 --expect-fps 30 --expect-duration 8 --audio none
```

使用你實際匯出的檔名；工作區通常產生 `editor-<task-id>.mp4`。包裝器不修改永久環境變數。

## 5. 做你的第一支作品

提供主題、素材、時長與比例；聲音可選無聲、自己的錄音／音樂，或另外設定 TTS／合成音樂。AI 會補問真正缺少的資料，其餘選擇可交由它提出草案。

網頁演示使用：
```powershell
node skills/fuxing-ho-web-video/scripts/create-project.mjs my-lesson
cd my-lesson
npm.cmd install
npm.cmd run dev
```

開啟終端機顯示的網址。這個入口產生寶藍金主題、繁中示範章節；`npm.cmd run build` 檢查編譯。要錄成影片，依[原理與流程](../skills/fuxing-ho-web-video/references/RECORDING.md)進行；尚未附音訊時只能手動推進，不能宣稱完成配音同步。

## 常見狀況

- 找不到 ffmpeg：先安裝並重新開終端機，執行 `ffmpeg -version`。
- 找不到瀏覽器：重跑 setup.mjs；工具也會嘗試已安裝的 Chrome／Edge。
- 中文字型不同：範例使用系統字型；跨電腦一致的正式成片需自備可散布字型並保留授權。
- 不知道使用哪個 API：先跑不需要 API 的無聲範例，再按需求設定配音。
