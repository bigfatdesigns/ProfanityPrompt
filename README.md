# Creative Cursing API (Node + SQLite)

A small Node.js API for generating a two-word "creative curse" phrase from two tables:
- `words_a`
- `words_b`

Each `/phrase` call returns one random word from each table.

## Tech Stack

- Node.js + Express
- SQLite (`better-sqlite3`)
- Hosted on Render

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Seed initial words (optional, app also auto-seeds if empty):

```bash
npm run seed
```

3. Start the API:

```bash
npm start
```

API default URL: `http://localhost:3000`

## API Endpoints

- `GET /health`
- `GET /phrase`
- `GET /words/a`
- `GET /words/b`
- `POST /words/a` body: `{ "word": "example" }`
- `POST /words/b` body: `{ "word": "example" }`

### Example Response (`GET /phrase`)

```json
{
  "wordA": "thunder",
  "wordB": "muffin",
  "phrase": "thunder muffin"
}
```

## Render Deployment

### Option A: Blueprint (recommended)

1. Push this repo to GitHub.
2. In Render, choose **New +** -> **Blueprint**.
3. Select your repo. Render will detect `render.yaml`.
4. Deploy.

### Option B: Manual Web Service

1. New -> Web Service.
2. Runtime: Node.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add env var `NODE_VERSION=20`
6. (Optional) Add `DB_PATH=/opt/render/project/src/data/creative_curse.db`

## Alexa Integration (High Level)

1. Create an Alexa Custom Skill.
2. Add intent (e.g. `CreativeCurseIntent`).
3. In your intent handler, call `GET https://<your-render-url>/phrase`.
4. Speak the `phrase` field in Alexa response.

## Alexa Integration (Implemented In This Repo)

This repository now includes a full Alexa skill scaffold:

- `alexa-skill/lambda/index.js` Lambda handler using `ask-sdk-core`
- `alexa-skill/interaction-model.json` interaction model JSON
- `alexa-skill/sample-test-event.json` Lambda test event
- `alexa-skill/README.md` step-by-step AWS + Alexa Console setup

Current default API target in Lambda:

- `https://creative-cursing-api.onrender.com`

You can override this with Lambda env var:

- `API_BASE_URL`

## Notes

- This MVP uses SQLite for simplicity.
- On free/ephemeral infrastructure, filesystem persistence may reset on redeploy or instance restart.
- For persistent production data, switch to managed Postgres.
