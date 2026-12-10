# 呂奕廷 Yi-Ting Lu 個人網站

純靜態網頁，不需要建置，可以直接放上 GitHub Pages。

- `index.html`：所有文字內容都在這裡改
- `en/index.html`：英文版，內容跟中文版逐段對應；改中文版時記得同步改這頁。兩頁右上角的 EN／中文 按鈕互相切換，會停在同一個區塊
- `css/style.css`：配色、版面、深淺色主題（檔案最後一段是本站自己加的調整）
- `js/main.js`：深色模式切換、手機選單、論文分頁、影片自動播放、圖片放大
- `media/`：圖片（WebP）和影片（MP4）
- `docs/`：放 CV PDF

本機預覽：直接用瀏覽器打開 `index.html`，或在這個資料夾執行 `python -m http.server` 再開 http://localhost:8000

版面與程式碼改自 Ting-Ju Wei 的個人網站（https://github.com/BerryWei/BerryWei），授權 CC BY 3.0，頁尾保留出處。

## 設計方向（2026-12-10 用 unslop skill 調整）

- 配色：冷色中性底（鋁板），強調色取自研究圖中 FE-ODMN 模擬線的藍色 `#2E6B9E`；橘色只用在「待確認」標記
- 字型：英文 Inter／Newsreader，中文思源黑體（Noto Sans TC）／思源宋體（Noto Serif TC），由 Google Fonts 載入
- 專屬記號：杯口有耳的杯子（制耳），用在左上角標誌、頁尾和分頁圖示 `media/favicon.svg`
- 樣式調整都集中在 `css/style.css` 最後一段
