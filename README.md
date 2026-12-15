# HA 3D Home Design
版本 0.1.7.5，新增獨立天花格柵與等距排列，修正首頁及編輯器牆色。含使用者提供的 LINYAO 圖片。
JMGLink HA 3D Home 0.1.7 非官方擴充。保留原版編輯器，新增水泥及木紋牆面、格柵天花、燈具外型與壁掛冷氣擺葉。支援 Home Assistant OS 的 aarch64、amd64 主機。

## 安裝
1. 複製目前 GitHub 儲存庫首頁網址。
2. 在 Home Assistant 開啟「設定 → 應用程式 → 安裝應用程式」，從右上角選單進入「儲存庫」。
3. 貼上網址並新增，搜尋 JMGLink HA 3D Home + Design，選擇安裝、啟動、開啟網頁介面。
4. 先從原版匯出專案，再於擴充版匯入副本。兩者各自儲存專案，共用原版媒體目錄。已安裝本機擴充版也要先匯出，GitHub 版會另外建立應用程式。

## 建置與更新
安裝時由 HA 下載原作者的 Docker 映像並在本機套用修改。本儲存庫僅提供建置設定和補丁。主機需能存取 GitHub 及 docker.jmglink.cn。原版映像若變更或無法取得，安裝可能失敗。未在 HA OS 實機測試。
發布更新時提高 jmglink_design/config.yaml 的 version，再至 HA 商店檢查更新。更換上游版本前需重測補丁。

[功能及使用方式](jmglink_design/DOCS.md) · [原作者專案](https://github.com/freedomTT/JMGLink-ha-3d-home)
