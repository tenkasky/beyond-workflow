# AI 交接包：流程之外（Beyond Workflow）

給接手這個網站的 AI。先讀完這份再動手。

網站主人是 TenkaSky。
網站網址：https://tenkasky.github.io/beyond-workflow/（repo：tenkasky/beyond-workflow）。這是個人網站，分享 AI 實作、作品、影音、讀書心得與知識分享。
技術：GitHub Pages 原生 Jekyll 建站。沒有外掛、沒有 GitHub Actions workflow、沒有資料庫或 CMS。
這個 repo 是公開的。

## 不能違反的規則

1. **推送就是公開。** 推到這個 repo 的任何分支都會公開。每一次推送前，都要網站主人親口同意這一次的改動。不要把草稿推到任何分支。
2. **只放主人確認可公開的內容。** 絕不放：私人書庫原文、公司內部教材、未公開的專案資料、個人聯絡資訊、影片原檔。
3. **先私人預覽，再問能不能發。** 在自己的環境建站，把預覽（私人頁面或截圖）給主人看。
4. **不擅自加東西。** 沒被要求就不要加外掛、CMS、分析工具、廣告、付費服務或 Actions workflow。
5. **保留設計。** 深青 `#0f4c5c`＋朱紅 `#d23a1f`，logo 在 `_includes/logo.svg`。沒被要求就不改。
6. **回報要誠實。** 沒確認上線就不要說已上線。

## 檔案結構

```text
_config.yml              網站設定（名稱、baseurl、文章網址、三個主題）
_posts/                  文章，一篇一檔：YYYY-MM-DD-英文代稱.md
_templates/post-template.md  新文章模板（不會出現在網站）
_layouts/default.html    外框：頁首、頁尾、字型、CSS
_layouts/post.html       文章頁
_includes/               頁首、頁尾、logo、主視覺、文章列、YouTube 區塊、關於我
_data/works.yml          作品清單
_data/videos.yml         影音清單
index.html               首頁：學習筆記、作品、影音、關於我
notes/index.html         學習筆記依主題整理
assets/css/site.css      全站樣式
assets/js/site.js        首頁主題篩選
_docs/操作說明.md、HANDOFF.md、README.md  說明文件（不會出現在網站）
```

## 文章欄位（front matter）

```yaml
---
layout: post
title: "文章標題"
date: 2026-12-31
topic: AI 實作        # 只能是 AI 實作、讀書心得、知識分享 之一
summary: "一兩句摘要"
youtube: ""          # 影片 ID；空字串＝顯示佔位框；刪掉這行＝不顯示影片區
---
```

用 `topic`（單一值）而不是 `tags`，因為 Obsidian 的 tags 不能有空格。
`demo: true` 只給示範文章用，正式文章不要加。

## 發一篇新文章

1. 拿到主人給的 Markdown（Obsidian 原稿）。
2. 存成 `_posts/YYYY-MM-DD-slug.md`。slug 用小寫英文和連字號，會變成網址 `/notes/slug/`。
3. 補齊或修正 front matter。缺 summary 就請主人給，或先擬一句給主人確認。
4. 轉換 Obsidian 語法：
   - `[[另一篇]]` → `[另一篇](/beyond-workflow/notes/那篇的slug/)`
   - `![[圖.png]]` → 圖片放 `assets/images/slug/圖.png`，寫成 `![說明](/beyond-workflow/assets/images/slug/圖.png)`
   - `> [!note]` 這類 callout → 一般引用區塊 `>`
   - 網站有 baseurl `/beyond-workflow`，所以 Markdown 裡的站內連結和圖片路徑都要以 `/beyond-workflow/` 開頭，例如 `/beyond-workflow/notes/slug/`。
5. 在自己的環境建站：`jekyll build -s . -d /tmp/site-out`（先 `gem install jekyll`）。
   GitHub Pages 用的是 Jekyll 3.10，不要用 Jekyll 4 才有的語法。
6. 做私人預覽給主人看。改到主人滿意。
7. 主人說可以發之後：`git add`、`git commit`、`git push` 到預設分支。
8. 等一兩分鐘，打開文章網址確認上線，再回報網址。建站失敗就看 repo 的 Actions 分頁的錯誤訊息。

## 影片：Videolink.md

主人的 Obsidian 資料夾 `AI_Knowledge_Base/beyond-workflow` 裡有一個 `Videolink.md`。它是 YouTube 上傳紀錄，每上傳一支影片就多一行，格式像這樣：

```
- 2026-12-13 22:49｜[影片標題](https://www.youtube.com/watch?v=影片ID)（原始影片檔名.mp4）
```

- **Videolink.md 不是文章，絕對不要發成文章**，也不要放進 repo。自動發文時把它排除。
- 發一篇文章時，到 Videolink.md 找對應的那一行：先比標題，標題不同再比影片檔名（例如檔名裡的 EP01 對文章的 ep01）。
- 找到就把網址 `v=` 後面那串影片 ID 填進文章的 `youtube` 欄位，同時更新 `_data/videos.yml` 對應那筆的 `youtube`。
- 找不到對應的那一行，就保留 `youtube: ""`（佔位框），並告訴主人。不要自己猜影片。
- 加上影片也是一次推送，推送就公開，一樣要主人先說可以。
- 影片嵌入的寫法在 `_includes/youtube.html`，不要改掉這幾點，否則 YouTube 會顯示「影片播放器設定錯誤（錯誤 153）」：
  - 用 `https://www.youtube.com/embed/影片ID`。
  - iframe 要有 `referrerpolicy="strict-origin-when-cross-origin"`，`_layouts/default.html` 也有同樣的 `<meta name="referrer">`；不要加 `no-referrer`。
  - `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"` 加 `allowfullscreen`。
  - 播放器下面保留「到 YouTube 觀看」的連結，當備案。

## 改錯字、更新文章

改好後給主人看差異（diff），主人同意再推送。推送就公開。

## 下架文章

刪掉 `_posts/` 裡的檔案，主人同意後推送。提醒主人：公開 repo 的歷史紀錄還留得到舊內容。

## 作品、影音、關於我

- 作品：`_data/works.yml`，每筆有 title、kind、desc、link，可加 youtube（影片 ID），有影片時封面換成播放器。還有任何一筆 `sample: true` 時首頁會顯示「版面示範」提示，換成真作品時刪掉 `sample`。主人說「放在作品一」就是改第一筆。
- 影音：`_data/videos.yml`，每筆有 title、desc、youtube（影片 ID）。
- 關於我：`_includes/about.md`，一般 Markdown。換成主人的介紹後，刪掉 `index.html` 裡「版面示範文字」那一行。

## 示範內容

`_posts/` 裡有 `demo: true` 的三篇示範文章，`_data/` 有示範作品與影片佔位，關於我是佔位文字。主人決定保留或刪除前，不要自己刪。
