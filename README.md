# 呂奕廷 Yi-Ting Lu 個人網站

純靜態網頁，不需要建置，可以直接放上 GitHub Pages。

- `index.html`：中文版，所有文字內容都在這裡改
- `en/index.html`：英文版，結構和中文版一樣、內容逐段對應；改中文版時記得同步改這頁。右上角的 EN／中文 按鈕互相切換，會停在同一個區塊
- `css/style.css`：配色、版面、深淺色主題、手機版
- `js/main.js`：深淺色切換、語言切換、導覽列目前位置、進場動畫、影片進入畫面才播放、點圖放大
- `media/`：圖片（WebP）和影片（MP4）。`dmn-zh.mp4`／`dmn-en.mp4` 是首頁的 DMN 原理動畫
- `docs/`：放 CV PDF

本機預覽：在這個資料夾執行 `python -m http.server` 再開 http://localhost:8000

## DMN 動畫

原始碼在 `C:\LU_YI_TING\videos\remotion-test\src\DmnVideo.tsx`（Remotion），中英兩版。重新產生：

```
cd C:\LU_YI_TING\videos\remotion-test
npx remotion render src/index.ts DmnZh C:/LU_YI_TING/personal-website/media/dmn-zh.mp4 --codec=h264 --crf=26
npx remotion render src/index.ts DmnEn C:/LU_YI_TING/personal-website/media/dmn-en.mp4 --codec=h264 --crf=26
```

## 設計方向（2026-12-10 第三版，frontend-design × apple-design）

- 版面、CSS、JS 全部自己重寫，不沿用其他網站的程式碼
- 招牌元素：首頁影片下方的「制耳曲線」分隔線（杯口高度對角度，實線＝FE-ODMN、虛線＝實驗，同論文 Fig. 1 圖例；是示意，不是實際數據）。捲動到時曲線由左往右畫出
- 字體：內文用系統字體（SF／蘋方、Segoe UI／思源黑體）；中文標題用 500 字重，不用粗黑；日期、圖號、數據讀數用 IBM Plex Mono 等寬字
- 結構：左對齊首頁（標題、自我介紹、右側三行簡歷）→ DMN 影片 → 制耳曲線 → 關於我 → 研究（四步流程條＋專案卡片）→ 論文 → 學經歷 → 聯絡
- 研究流程條是唯一使用編號的地方，因為它真的有先後順序；每張專案卡片標出自己在流程的第幾步
- 專案卡片：白底細框，圖在上；下方左邊文字、右邊等寬字讀數；手機版改成上下堆疊
- 配色：白底＋鋁板灰交替區塊；主色 `#2E6B9E`（深色模式 `#7FB0DA`）；橘色 `#C9731F` 只用在實驗資料與「還在處理」提示
- 導覽列：半透明毛玻璃，捲動時用淡出陰影取代硬分隔線；手機版導覽連結可橫滑
- 動態：按鈕按下即有回饋、捲動時淡入；系統開啟「減少動態效果」時關閉動畫、影片不自動播放
- 專屬記號：杯口有耳的杯子（制耳），用在左上角與 `media/favicon.svg`
