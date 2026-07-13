# Alexa Skill Setup (Profanity Prompt)

This folder contains everything needed to wire Alexa to your deployed API:
- Lambda handler code in `lambda/index.js`
- Alexa interaction model in `interaction-model.json`

## 1. Create Lambda Function

1. In AWS Lambda, create a function named `profanity-prompt-skill`.
2. Runtime: Node.js 20.x.
3. Upload the contents of `alexa-skill/lambda` as a zip (or use inline editor).
4. Add environment variable:
   - `API_BASE_URL=https://creative-cursing-api.onrender.com`

## 2. Install Lambda Dependencies

From this repo:

```bash
cd alexa-skill/lambda
npm install
```

Then zip `index.js`, `package.json`, `package-lock.json`, and `node_modules`, and upload to Lambda.

## 3. Create Alexa Custom Skill

1. Go to Alexa Developer Console.
2. Create Skill -> Custom.
3. Invocation name: `profanity prompt`.
4. In Build -> JSON Editor, paste `interaction-model.json`.
5. Save and build model.

## 4. Connect Skill to Lambda

1. In Endpoint, choose AWS Lambda ARN.
2. Paste your Lambda ARN for the default region endpoint.
3. Save endpoints.

## 5. Test in Alexa Console

Use test phrases:
- `open profanity prompt`
- `give me a profanity prompt`
- `another one`

Expected behavior:
- Alexa calls `GET /phrase` on your Render API.
- Alexa reads the returned `phrase` value.
