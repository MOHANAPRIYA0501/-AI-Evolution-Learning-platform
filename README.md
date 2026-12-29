# AI Evolution

# AI-Evolution-Learning-Platform

🌍 **Live Demo:** https://ai-evolution-ulkq.onrender.com

💻 **GitHub Repository:** https://github.com/MOHANAPRIYA0501/-AI-Evolution-Learning-platform

---

AI Evolution is an interactive educational platform that introduces ten stages in the evolution of AI through three modes: **Play**, **Learn** and **Code**. The application uses Java 21, Spring Boot 3.5 and plain HTML, CSS and JavaScript. The Spring Boot server serves the frontend directly; no separate frontend build is required.

## Learning journey — all 10 levels implemented

Levels unlock in sequence after the previous level's hands-on completion activity is passed. Each level has a Play experiment, a Learn explanation and Java-style Code notes. Completing a level awards 100 XP once per browser session.

1. **Rule-Based Systems** — interactive chatbot, predefined rules, custom keyword/response rules and matched-rule explanation.
2. **Machine Learning** — educational K-Nearest Neighbours (KNN) text classification using labelled examples, bag-of-words vectors, Euclidean distance, three nearest neighbours and majority voting.
3. **Neural Networks** — calculate a single neuron's weighted sum and sigmoid activation from adjustable inputs.
4. **Deep Learning** — walk through a conceptual multi-layer representation pipeline for image, audio or text inputs.
5. **Transformers** — inspect an illustrative token-attention distribution and learn query/key/value attention concepts.
6. **Generative AI** — prompt-design lab covering task, audience and output format. The offline response is a fixed teaching template, not model-generated content.
7. **Large Language Models** — inspect illustrative next-token candidate probabilities and select a token to extend the context.
8. **Multimodal AI** — simulate combining a selected visual observation with a text question. It does not perform actual image recognition.
9. **AI Agents** — execute a three-step simulated agent workflow with goal interpretation, tool observation and planning.
10. **Emerging and Advanced AI** — evaluate an AI deployment scenario using privacy, reliability, human review and safeguards.

**Accuracy note:** Levels 3–10 are educational simulations, not integrations with trained neural networks, transformer models, LLMs, vision models or autonomous external tools. Each activity explains what is simplified. Level 2 is a small fixed KNN demonstration, not a production spam detector.

## Requirements

- JDK 21 (Java 21 LTS)
- Apache Maven 3.9 or newer
- A modern browser (Chrome or Edge recommended)
- Optional: Sarvam AI API key for server-generated text-to-speech

## Run locally

Extract the ZIP, open a terminal in the `ai-evolution` directory (the folder containing `pom.xml`), then run:

```bash
mvn clean test
mvn spring-boot:run
```

Open <http://localhost:8081> in your browser. The project sets `server.port=8081` to avoid the port 8080 conflict encountered on the development machine.

To package and run an executable JAR:

```bash
mvn clean package
java -jar target/ai-evolution-1.0.0.jar
```

## Kids Mode page-by-page voice tutor

A small cat tutor named Milo appears below the level banner. It explains the current level separately for the Play, Learn and Code tabs in simple English and conversational Tamil mixed with common English technical terms. Select Tamil or English in the Voice menu and press **Explain this page**. The explanation changes when you switch levels or tabs. Developer Mode reads the English explanation.

The app first requests Sarvam AI TTS from `/api/voice`. If Sarvam is unavailable, the browser's built-in speech synthesis is attempted as a fallback (voice availability depends on the browser and installed voices). The status under Milo reports whether Sarvam or the browser voice is being used and displays API errors.

## Configure Sarvam AI Text-to-Speech

The API key is read only from the `SARVAM_API_KEY` environment variable. Do not commit the key or place it in frontend files.

**Windows PowerShell (current terminal only):**

```powershell
$env:SARVAM_API_KEY = "YOUR_SARVAM_API_KEY"
mvn spring-boot:run
```

**Windows Command Prompt (current terminal only):**

```bat
set SARVAM_API_KEY=YOUR_SARVAM_API_KEY
mvn spring-boot:run
```

**macOS/Linux:**

```bash
export SARVAM_API_KEY="YOUR_SARVAM_API_KEY"
mvn spring-boot:run
```

Optional persona/model overrides (environment variables):

```text
SARVAM_TTS_MODEL=bulbul:v4-flash
SARVAM_VOICE_KIDS_EN=aparna_en_edtech
SARVAM_VOICE_KIDS_TA=gokul_ta_narration
SARVAM_VOICE_DEVELOPER_EN=simran_en_customer
```

Keep `SARVAM_API_KEY` in the server environment only. Never place it in `app.js`, HTML, CSS, or committed properties.

Voice settings: model `bulbul:v4-flash`; Kids Mode uses `aparna_en_edtech` for English and `gokul_ta_narration` for Tamil; Developer Mode uses `simran_en_customer` in English. These are documented V4 persona IDs. The UI offers Tamil (`ta-IN`) and English (`en-IN`); Developer Mode forces English. Voice parameters are tuned separately for each profile. If the key is absent or Sarvam is unavailable, Milo attempts browser speech synthesis as a fallback and displays the reason Sarvam failed. The non-voice learning features remain available.

The REST API accepts up to 2,500 characters per request. The backend validates the text length and language, uses the current `language_code` request field, and never returns the API key. Sarvam does not support SSML; natural pauses are created with sentence punctuation and short conversational phrasing.

## API endpoints

### `POST /api/chat`

Example request:

```json
{
  "message": "hello",
  "customRules": []
}
```

Returns `reply`, `matchedRule` and `explanation`. Custom rules are checked before the built-in rules.

### `POST /api/voice`

Example request:

```json
{
  "text": "Vanakkam! Machine Learning na examples-la irundhu patterns learn pannradhu.",
  "language": "ta-IN"
}
```

Returns base64 audio and a MIME type. The API key is never returned to the browser.

## How progression works

- Level 1 starts unlocked. Add a custom keyword-response rule and send a message that matches it.
- Level 2 unlocks after Level 1. Train the KNN example set, make a prediction and inspect the nearest neighbours.
- Levels 3–10 unlock one at a time after the previous level is completed.
- Each level awards 100 XP once. Completion and XP are currently stored in page memory and reset when the page is refreshed; there are no accounts or server-side progress records.

## Learning and implementation limitations

- **Level 2 KNN:** uses eight fixed text examples and simple word-count vectors. The model is intentionally tiny and unsuitable for real spam filtering.
- **Level 3:** one forward-pass neuron with fixed illustrative weights; no training/backpropagation is implemented.
- **Level 4:** conceptual layer pipeline; it does not run a deep-learning model.
- **Level 5:** illustrative token weights; not computed from transformer query/key vectors.
- **Level 6:** prompt design exercise with a fixed local teaching response; no generative model API is called.
- **Level 7:** fixed illustrative next-token probabilities; not an LLM inference engine.
- **Level 8:** uses a selected visual description rather than analysing an uploaded image.
- **Level 9:** simulates a fixed plan and tools; it does not connect to external services.
- **Level 10:** educational responsible-AI scenario; it is not a formal compliance assessment.
- Browser microphone speech recognition depends on browser support and permission. Sarvam is used for text-to-speech playback.
- The chatbot response text is primarily English. Kids Mode can wrap replies in conversational Tamil for spoken playback; it does not translate all chatbot responses.

## Project structure

```text
ai-evolution/
├── pom.xml
├── README.md
└── src/
    ├── main/
    │   ├── java/com/aievolution/
    │   │   ├── AiEvolutionApplication.java
    │   │   ├── ChatController.java
    │   │   └── VoiceController.java
    │   └── resources/static/
    │       ├── index.html
    │       ├── style.css
    │       └── app.js
    └── test/java/com/aievolution/
        └── ChatControllerTest.java
```

## Beginner-first page guides

Every level now displays a **Start Here** guide before the Play / Learn / Code tabs. The guide explains, in simple English and conversational Tamil mixed with English technical terms:

- what the current page is demonstrating;
- how the concept or simulation works;
- the exact steps to try the activity;
- a short everyday analogy; and
- what the demonstration does not do (where relevant).

Milo's **Explain this page** voice uses the beginner guide while the Play tab is selected. The Learn and Code tabs continue to use their own level-specific explanations. No prior AI or programming knowledge is assumed for the Start Here guide.

### Voice playback controls

The Milo tutor includes **Explain this page** and **Stop voice** controls. Stop voice cancels an in-progress Sarvam audio request, pauses active audio playback, and cancels browser speech-synthesis fallback. The same Stop voice button also stops audio started by the chat's “Speak last reply” or automatic reply playback.

## Milo voice profiles

- **Kids Mode — English:** `aparna_en_edtech`, an engaging, lively educational voice.
- **Kids Mode — Tamil:** `gokul_ta_narration`, a Tamil narration persona. Tamil explanations use Tamil script for Tamil words and English script for technical terms.
- **Developer Mode — English:** `simran_en_customer`, a clear customer-conversation persona used here for professional technical delivery.

Starting V4 Flash parameters are intentionally moderate: Kids English pace `0.90`, pitch `0.12`, temperature `0.72`; Kids Tamil pace `0.88`, pitch `0.10`, temperature `0.72`; Developer English pace `0.98`, pitch `0.0`, temperature `0.58`. These are engineering starting points, not claims of objectively best-sounding settings. Audition the real output on your target speakers and devices before tuning further. Browser fallback uses a slightly slower rate and a small pitch lift in Kids Mode.

Sarvam V4 Flash supports `pace`, `pitch`, `loudness` and `temperature`, but does not support SSML. Sentence punctuation and concise dialogue provide pause cues. Actual voice quality and pronunciation must be judged from generated audio; this ZIP was prepared without an API key, so live Sarvam audio could not be generated during this build.

## Generate real voice audition samples (Windows PowerShell)

The source ZIP does not contain an API key and therefore does not include fabricated or prerecorded audio. To generate real Sarvam audio for comparison, set `SARVAM_API_KEY` in PowerShell and run:

```powershell
$env:SARVAM_API_KEY = "YOUR_SARVAM_API_KEY"
.\scripts\test-sarvam-voices.ps1
```

The script calls Sarvam's live V4 Flash REST API and saves WAV samples for Aparna (Kids English), Sanchita (alternate Kids English), Gokul (Kids Tamil/Tanglish) and Simran (Developer English) into `voice-samples`. The key is read from the environment and is never written to disk or printed. Listen to the samples on the same speakers/headphones you intend children to use before changing the recommended persona.


## Evolution Hub additions

The Evolution Hub adds:
- Milo's offline concept helper (rule-based educational explanations; not an LLM).
- An offline prompt-design playground that demonstrates task/audience/format structure.
- Browser-local XP, completed-level progress and milestone achievements.
- A ten-question final assessment. Complete all ten existing learning levels and score at least 80% to unlock the printable certificate.
- Certificate printing through the browser's **Print → Save as PDF** workflow.

Progress and certificate status are stored in the current browser's local storage. They are not synced across devices and are not independently verified by a central server. The certificate is an AI Evolution course-completion award, not an accredited qualification.

## Fast deployment (Render)

1. Push this project folder to a GitHub repository.
2. In Render, choose **New → Blueprint**, connect the repository and deploy using `render.yaml` (or create a Docker web service using the included `Dockerfile`).
3. Render builds the Java 21 Spring Boot application and serves the frontend from the same service.
4. Optional: add `SARVAM_API_KEY` under the service's Environment settings to enable Sarvam TTS. Do not put the key in source code.
5. Open the generated HTTPS URL. Microphone access requires HTTPS or localhost.

For local verification:

```bash
mvn clean test
mvn clean package
java -jar target/ai-evolution-1.0.0.jar
```

The service listens on the platform-provided `PORT` environment variable (default 8081).

## Dashboard visual refresh

The latest dashboard refresh keeps the existing ten-level learning flow and adds an integrated learning dashboard near the top of the page, an original Milo mascot image, a compact Milo learning companion, an AI Playground prompt-design simulation, progress and achievement cards, a final assessment/certificate area, and a consistent dark-only theme. Experiment results now include input-aware explanations showing what happened, why it happened and what the learner should understand. A detailed project/interview guide is available in `PROJECT_INTERVIEW_NOTES.md`. The layout is responsive for desktop, tablet and mobile widths.

The Milo guide and Playground remain local educational demonstrations; they do not call a live LLM. Learning progress and certificate pass state are stored in the current browser using localStorage. The course certificate is an AI Evolution platform certificate, not an externally accredited qualification.

## Run locally

```bash
mvn clean spring-boot:run
```

Then open `http://localhost:8080`. Configure `SARVAM_API_KEY` in the environment to enable Sarvam voice playback.


## Experiment explanations and dark-only interface

After running a learning activity, the application displays an explanation tied to the values or choices supplied by the learner. It separates the input, observed result, underlying rule/calculation and key takeaway. The interface is dark-only; the light-theme switch and light-theme styles have been removed. See `PROJECT_INTERVIEW_NOTES.md` for the architecture, each file's responsibility, API contracts and interview questions.
