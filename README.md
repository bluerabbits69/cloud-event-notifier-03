# cloud-event-notifier-03

Azure Functions(Timer trigger template)
毎時決まった時間にSlackに通知を送るサンプルコード  
（100本ノックの第3弾）

---

## 🚀 機能概要

- 毎朝7時（日本時間）にSlackへ自動通知します。

## 📦 ディレクトリ構成

```
cloud-event-notifier-02/
├── src/functions/
│   └── NotifyDaily.ts       # Event Grid Trigger 関数本体
├── .env                      # ローカル用Webhook URL（dotenv）
├── package.json
├── tsconfig.json
├── local.settings.json       # Azure Functions ローカル設定
└── README.md
```

## 🔧 セットアップ手順

1. ローカルでの実行
```bash
npm install
npm run build
func start
```
.env に以下を記述：
```
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```
---
2. Azureへのデプロイ

```bash
func azure functionapp publish func-cloud-notifier-03-dev
```
3. Slack Webhookを環境変数として登録（Azure側）
```bash
az functionapp config appsettings set \
  --name func-cloud-notifier-03-dev \
  --resource-group <rg_name> \
  --settings SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```

---

## ✨ 実行例（Slack通知）

☀️ おはようございます！今日も頑張りましょう！