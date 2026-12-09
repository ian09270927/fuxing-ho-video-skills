# 來源與改作

## Garden Skills

- 原專案：ConardLi/garden-skills
- 來源：https://github.com/ConardLi/garden-skills
- 固定來源版本：`f2d7adeaf53dcce3d0eb19cbffe8c04f4c636c2a`
- 納入部分：`skills/motion-showreel`、`skills/web-video-presentation`
- 授權：MIT。原始授權文字原樣保存在兩個技能內的 `LICENSE.upstream`。
- 原技能入口原樣保存在各技能的 `UPSTREAM_SKILL.md`，供查考歷史流程；本改作入口為 `SKILL.md`。當兩者協作方式不同時，以使用者指示與本改作入口為準。
- 未納入上游宣傳網站、展示影片、其他技能、商業 API 廣告或私人品牌文件。

## 福星何大師新增與調整

繁體中文公開教學、品牌資料、程式影片技能入口、教學演示技能入口、可執行品牌片頭、寶藍金品牌主題、跨平台初始化工具、Windows FFmpeg 字型修正、封裝檢查與 CI。這些改作不改變上游程式的原始來源歸屬。

上游 Markdown 技術參考保留原語言與部分原有路由文字；其中相鄰技能若未收錄，請依上游 GitHub 查閱。新使用者由本專案 README 與兩個 SKILL.md 開始，不需逐份閱讀所有參考。

## 品牌與標誌

MIT 授權涵蓋本專案可授權的程式、文件和範例，不表示取得福星何大師名稱、肖像或標誌的專屬權利，也不代表品牌背書。歡迎改成自己的品牌；請在對外作品清楚署名實際製作者。


Windows 相容改動另包含以 lstat／unlink／rmdir 避免本機 Node 24 原生 rmSync 崩潰；一般預覽與渲染工具使用此相容清理。
