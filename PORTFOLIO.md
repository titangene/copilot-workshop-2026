# 待辦清單 Web App

這是在 GitHub Copilot 實戰工作坊完成的待辦清單 Web App。使用者可以管理待辦、篩選進度及切換色彩主題；資料會保存在瀏覽器中，重新整理後仍可使用。

## 線上展示

https://titangene.github.io/copilot-workshop-2026/

將佔位文字替換成自己的 GitHub 帳號與 repository 名稱。

## 功能

- 新增待辦事項；空白內容不會新增。
- 勾選或取消勾選待辦，完成項目會顯示刪除線並淡化。
- 刪除單筆待辦事項。
- 顯示整份清單的未完成項目數量。
- 依「全部」、「未完成」或「已完成」篩選清單。
- 篩選結果為空時，顯示相對應的提示。
- 切換淺色與深色模式，並記住手動選擇；未手動選擇時跟隨作業系統偏好。
- 一次清除所有已完成項目；執行前會詢問確認，沒有已完成項目時按鈕停用。
- 透過 localStorage 保存待辦資料，重新載入頁面後仍可讀取。
- 採用置中卡片版面，並支援手機螢幕。

## 技術

- 使用 HTML、CSS 與原生 JavaScript。
- 不使用框架、套件或外部 CDN，無需建置流程，可離線開啟。
- 使用 CSS 變數管理色彩，支援淺色與深色主題。
- 使用瀏覽器 localStorage 保存待辦資料與手動選擇的主題。

## 開發方式

- 透過 GitHub Copilot Agent Mode，依需求建立並逐步擴充 `index.html`、`styles.css` 與 `app.js`。
- 使用 Microsoft Learn MCP 查詢 `prefers-color-scheme` 與深色主題色彩對比的官方建議。
- 使用 GitHub MCP 讀取 issue，依 issue 需求提出修改計畫，確認後再實作、驗證並建立 Pull Request。
- 以 `.github/copilot-instructions.md` 記錄專案技術與協作規範。
- 以 `.github/prompts/fix-issue.prompt.md` 將讀取 issue、等待確認、建立分支、修改、驗證及開 PR 的步驟整理成可重複使用的 workflow。

## 我學到什麼

- 清楚描述需求與限制，有助於讓 AI 產出符合專案技術選擇的修改。
- 先檢視 issue 並確認修改計畫，能讓人參與需求判斷並掌握變更範圍。
- MCP 能讓開發流程連結官方文件與 GitHub issue，不只依賴本機程式碼。
- 將重複步驟寫進 prompt 與專案指示，能讓協作流程更一致，也更容易重複執行。
- 對互動功能進行實際操作驗證，可以檢查畫面、資料保存與例外情境是否符合預期。
