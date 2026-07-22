const express = require("express");
const app = express();

// 배포 검증용: 이미지 태그/버전을 환경변수로 노출
const APP_VERSION = process.env.APP_VERSION || "dev";
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.json({
    message: "Hello from GitHub Actions CI/CD!",
    version: APP_VERSION,
    stack: "Node.js/Express",
    path: "GitHub -> GitHub Actions(CI) -> Docker Hub -> ArgoCD(CD) -> Kubernetes",
  });
});

app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`listening on ${PORT}, version=${APP_VERSION}`);
});
