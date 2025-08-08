import { app, InvocationContext, Timer } from "@azure/functions";
import axios from "axios";

// メイン関数
export async function NotifyDaily(myTimer: Timer, context: InvocationContext): Promise<void> {
    context.log('Timer function processed request.');

    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
    if (!slackWebhookUrl) {
        context.error("❌ SLACK_WEBHOOK_URL is not set");
        return;
    }

    const message = {
        text: "☀️ おはようございます！今日も頑張りましょう！"
    };

    try {
        await axios.post(slackWebhookUrl, message);
        context.log("✅ Slack通知成功!");
    } catch (err) {
        context.error("❌ Slack通知失敗:", err);
    }
}

app.timer('NotifyDaily', {
    schedule: '0 0 22 * * *',  // 毎朝7:00(JTC = UTC + 9)
    //schedule: '0 */5 * * * *',  // テスト用（5分ごと）
    handler: NotifyDaily
});
