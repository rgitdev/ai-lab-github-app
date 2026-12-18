# ai-lab-github-app

Minimal GitHub App token generator for an agent.

## Setup

1. Create a GitHub App (Settings → Developer settings → GitHub Apps).
   Permissions: Contents read/write, Pull requests read/write, Issues if needed.
   Webhook: off.
2. Install it on your account and pick only the repos the agent should touch.
3. Download the private key (`.pem`) and save it as `agent-app.pem` (or set `GH_APP_KEY` to its path).

## Usage

```bash
bun install
```

```bash
export GH_APP_ID=123456 GH_INSTALLATION_ID=7890123
```

```bash
TOKEN=$(bun token.ts)
```

The token is valid ~1h. Use it with git and `gh`:

```bash
git clone https://x-access-token:$TOKEN@github.com/OWNER/REPO.git
```

```bash
GH_TOKEN=$TOKEN gh pr create ...
```
