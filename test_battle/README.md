# battle.html 自動效果測試

battle.html（卡片效果全自動對戰）的回歸測試。改完引擎或卡片效果後跑一遍，確認以前正常的卡沒有被弄壞。

## 準備（第一次）

```
cd test_battle
npm init -y
npm install playwright
npx playwright install chromium
```

## 執行

| 指令 | 內容 |
|---|---|
| `node run_all.js` | 全部重跑（約 20〜30 分鐘） |
| `node t35.js` | 單一情境測試檔 |
| `node verify/run.js "^WX26-P2"` | 自動句型驗證（從卡片文字判讀效果並建盤面檢查），參數是卡號的正規表示式 |
| `node fuzz.js "^WX26-P2" 3` | 隨機整合測試（每張卡放場上／使用／LB／起動／攻擊，檢查不會出錯） |
| `node bot.js 4` | 隨機對打 4 局 |
| `node dumpqa.js "^WX26-P2-"` | 列出尚未定義效果的卡＋官網 Q&A（需要 ../js/qa_batch*.json） |
| `node build_h.js` | 修改 verify/h*_body.js 後重建 h*.js |

## 檔案

- `harness.js`：在頁面中注入的測試工具（T.start / T.put / T.act / T.use …）
- `verify/hx.js`：手寫測試用的額外工具（T.base / T.au / T.en / T.ac / T.us / T.under / T.setPow，白板シグニ T.V1・T.V2）
- `t1b.js`〜`t38.js`：各批實作時寫的情境測試
- `h1.js`〜：逐張驗證的手寫測試（由 `verify/h*_body.js` 產生）
- `verify/spec.js`：卡片文字 → 效果規格；`verify/vf.js`：依規格建盤面驗證；`verify/run.js`：執行器
- t1d／t2g／t31 有少數項目受隨機ライフバースト影響，偶爾失敗、重跑可過
