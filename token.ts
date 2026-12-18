import { createAppAuth } from "@octokit/auth-app";

const auth = createAppAuth({
  appId: process.env.GH_APP_ID!,
  privateKey: await Bun.file(process.env.GH_APP_KEY ?? "agent-app.pem").text(),
  installationId: Number(process.env.GH_INSTALLATION_ID),
});

const { token } = await auth({ type: "installation" });
console.log(token); // valid ~1h
