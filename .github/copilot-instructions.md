# 專案協作指示

## 技術限制

- 本專案為純前端專案，只使用 HTML、CSS 與原生 JavaScript。
- 禁止引入任何框架或套件。
- 不要建立 `package.json`，也不要執行 `npm install`。
- 不要引用外部 CDN，確保專案可離線運作。
- App 檔案結構固定為根目錄的 `index.html`、`styles.css` 與 `app.js`。

## 程式風格

- 程式碼註解一律使用繁體中文。
- 變數與函式名稱使用英文 camelCase。
- CSS 顏色一律使用 `:root` 定義的 CSS 變數，不要寫死色碼。
- 使用 `const` 或 `let`，不要使用 `var`。
- 建立 DOM 內容時使用 `textContent` 或 `createElement`，不要用 `innerHTML` 組字串。

## 協作方式

- 修改前先條列說明預計修改的檔案與變動內容，等待使用者確認後再開始。
- 一次只處理一件事，不要順手進行未要求的重構。
- 完成後說明如何在瀏覽器中驗證變更。
