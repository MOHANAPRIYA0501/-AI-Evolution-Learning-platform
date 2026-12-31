# AI Evolution
**Live demo:** 
https://ai-evolution-ulkq.onrender.com/

An interactive learning platform that teaches AI through ten levels, from rule-based chatbots to AI agents. Learners try experiments, ask doubts to **Milo** (an AI cat companion), take a final assessment and get a certificate.

## Features

- Ten levels that unlock in order, each with **Play**, **Learn** and **Code** tabs
- "Start here" explanations in Tamil or English, with voice
- Kids mode and Developer mode
- Milo companion page for doubts, powered by Sarvam AI, with short offline notes as a fallback
- Learning dashboard with completed levels, XP and achievements
- "Go to next level" button after each level, then "Go to assessment"
- Offline prompt practice (AI Playground)
- 10-question final assessment (80% to pass) and printable certificate

## Tech stack

Java 21, Spring Boot 3.5, Maven, HTML, CSS, vanilla JavaScript, Sarvam AI, Docker and Render.

## Levels

| Level | Topic | What the activity really does |
|---|---|---|
| 1 | Rule-Based AI | Keyword chatbot with custom rules |
| 2 | Machine Learning | Small K-Nearest Neighbours text classifier |
| 3 | Neural Networks | Calculates one neuron |
| 4 | Deep Learning | Conceptual layer walkthrough |
| 5 | Transformers | Illustrative attention weights |
| 6 | Generative AI | Prompt-design demo with a fixed reply |
| 7 | Large Language Models | Illustrative next-token probabilities |
| 8 | Multimodal AI | Simulated image and text combination |
| 9 | AI Agents | Simulated three-step agent |
| 10 | Emerging & Advanced AI | Responsible-AI scenario |

Levels 3–10 are educational simulations, not trained models.

## Run locally

You need JDK 21 and Maven 3.9 or newer. In the folder with `pom.xml`, using PowerShell:

```powershell
$env:SARVAM_API_KEY="YOUR_SARVAM_API_KEY"
mvn spring-boot:run
```

Open <http://localhost:8081>. The key is optional: without it, Milo runs in offline mode and voice uses the browser's own voice.

Run the tests with `mvn clean test`.

## Environment variables

| Name | Purpose | Default |
|---|---|---|
| `SARVAM_API_KEY` | Milo answers and voice | none |
| `SARVAM_CHAT_MODEL` | Milo chat model | `sarvam-105b-conversations` |
| `SARVAM_TTS_MODEL` | Voice model | `bulbul:v4-flash` |
| `SARVAM_VOICE_KIDS_EN` | Kids English voice | `aparna_en_edtech` |
| `SARVAM_VOICE_KIDS_TA` | Kids Tamil voice | `gokul_ta_narration` |
| `SARVAM_VOICE_DEVELOPER_EN` | Developer voice | `simran_en_customer` |
| `PORT` | Server port | `8081` |

Never put the API key in code or commit it.

## API

| Endpoint | Request | Response |
|---|---|---|
| `POST /api/chat` | `{"message": "hello", "customRules": []}` | `reply`, `matchedRule`, `explanation` |
| `POST /api/milo` | `{"question": "What is ML?"}` (max 300 characters) | `answer` |
| `POST /api/voice` | `{"text": "Hello", "language": "en-IN"}` | base64 audio and MIME type |

## Project structure

```text
src/main/java/com/aievolution/
  AiEvolutionApplication.java   starts the app
  ChatController.java           rule-based chatbot
  MiloController.java           Milo AI answers
  VoiceController.java          text-to-speech
src/main/resources/static/
  index.html, app.js            lessons and dashboard
  evolution.js                  progress, Milo and playground
  style.css                     styling
  milo.html                     companion page
  playground.html               offline practice
  assessment.html, assessment.js
  certificate.html, certificate.js
src/test/java/com/aievolution/  tests
```

## Deploy on Render

1. Push the project to GitHub.
2. In Render, create a Blueprint from `render.yaml`, or a Docker web service from the `Dockerfile`.
3. Add `SARVAM_API_KEY` under **Environment**.

On Render's free plan, the app sleeps after 15 minutes without traffic, so the next visit takes about a minute to load.

## Limitations

- Progress and certificate status are stored only in the browser. There are no accounts or database.
- Assessment answers are checked in the browser, so the certificate is not tamper-proof.
- `/api/milo` and `/api/voice` have no rate limit, so public use can consume Sarvam credits.
- Some content, such as the Learn tab, is in English only.
- The certificate is a course-completion award, not an accredited qualification.