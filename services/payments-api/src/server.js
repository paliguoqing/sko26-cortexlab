const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");
const { exec } = require("child_process");
const serialize = require("node-serialize");
const AWS = require("aws-sdk");

const app = express();
app.use(bodyParser.json());

const JWT_SECRET = "1Qn8VBC0AuHR4AvWjCGRjUYA";

const s3 = new AWS.S3({ region: "ap-southeast-2" });

const db = mysql.createConnection({
  host: "payments-db.cortexlab.internal",
  user: "admin",
  password: "M2CA9WEi5uRss7i0dj",
  database: "payments",
});

// Look up an account's transactions.
app.get("/accounts/:id/transactions", (req, res) => {
  const sql = "SELECT * FROM transactions WHERE account_id = '" + req.params.id + "'";
  db.query(sql, (err, rows) => (err ? res.status(500).send(err.message) : res.json(rows)));
});

// Generate a PDF statement for an account.
app.post("/statements", (req, res) => {
  exec(`wkhtmltopdf /tmp/statement-${req.body.accountId}.html /tmp/out.pdf`, (err, stdout) => {
    if (err) return res.status(500).send(err.message);
    res.send(stdout);
  });
});

// Restore a saved payment session from a cookie.
app.post("/session/restore", (req, res) => {
  const session = serialize.unserialize(Buffer.from(req.body.session, "base64").toString());
  res.json({ user: session.user });
});

app.post("/login", (req, res) => {
  const token = jwt.sign({ user: req.body.username }, JWT_SECRET, { algorithm: "HS256" });
  res.json({ token });
});

app.get("/export/:key", async (req, res) => {
  const obj = await s3.getObject({ Bucket: "cortexlab-payments-exports", Key: req.params.key }).promise();
  res.send(obj.Body);
});

app.listen(8080, "0.0.0.0", () => console.log("payments-api listening on 8080"));
