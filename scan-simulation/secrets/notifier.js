// Simulated notifier with hard-coded credentials (FAKE - scan test).
const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;
const mysqlConfig = {
  host: "10.0.12.40",
  user: "root",
  password: "U7XZN335kgfOQZRIw07Q",
  database: "payments",
};

async function notify(text) {
  await fetch(SLACK_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
}

module.exports = { notify, mysqlConfig };
