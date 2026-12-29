# AI Evolution — Project & Interview Notes

## 1. 60-second interview introduction

**AI Evolution** is an interactive AI learning platform built with Java 21, Spring Boot 3.5.6, Maven, HTML, CSS and vanilla JavaScript. It teaches ten AI concepts through three views: Play, Learn and Code. Learners can experiment with a rule-based chatbot, a small K-Nearest Neighbours classifier, and guided demonstrations of neural networks, deep learning, transformers, generative AI, LLM token prediction, multimodal AI, AI agents and responsible AI. The browser communicates with Spring Boot REST endpoints for the chatbot and text-to-speech. Sarvam Bulbul V4 Flash provides optional voice output, while browser speech synthesis is used as a fallback. The frontend also includes Milo's educational guide, XP and progress tracking, a prompt-design playground, an assessment and a printable course-completion certificate. The project deliberately labels simulations as simulations; it does not claim that every learning activity is a production-trained AI model.

## 2. Problem statement and solution

Beginners often find AI concepts abstract when they are introduced only through definitions. AI Evolution turns those ideas into small experiments where a learner changes an input, runs an activity, sees an output and reads an explanation of what happened and why. The application combines simple demonstrations with technical notes so that the same project can support beginner learning and developer interview preparation.

## 3. Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Runtime | Java 21 | Runs the backend application |
| Backend framework | Spring Boot 3.5.6 | Application startup, REST endpoints and static resource hosting |
| Build | Maven | Dependency management, compilation, tests and packaging |
| Frontend | HTML5 | Page structure and learning controls |
| Styling | CSS3 | Dark visual theme, responsive layout and experiment presentation |
| Browser logic | Vanilla JavaScript | Learning activities, DOM updates, fetch requests, voice playback and local progress |
| Chat endpoint | Spring MVC REST | Deterministic rule-based chatbot response |
| Voice provider | Sarvam Bulbul V4 Flash | Optional text-to-speech audio generation |
| Browser APIs | Web Speech Recognition / speechSynthesis | Microphone transcription where supported and voice fallback |
| Progress storage | localStorage | XP, completed levels and certificate state on the current browser |
| Deployment | Docker + Render | Container build and hosted Spring Boot service |

## 4. Architecture and request flow

```text
Browser (index.html + style.css + app.js + evolution.js)
        |                                  |
        | POST /api/chat                   | POST /api/voice
        v                                  v
ChatController                         VoiceController
        |                                  |
Rule matching + response             Sarvam REST API
        |                                  |
JSON response                        Base64 WAV JSON response
        |                                  |
Browser renders explanation          Browser plays audio

Spring Boot also serves the static HTML, CSS, JavaScript, mascot image and notes.
```

There is no separate Node/React frontend build. Spring Boot serves files from `src/main/resources/static` directly. The frontend runs experiment calculations in the browser; only the chatbot and Sarvam voice features call backend endpoints.

## 5. What happens when a learner runs an experiment?

The experiment handler reads the current form values, applies the demonstration's calculation or fixed simulation, writes the result into the page, and creates a **Milo explains your experiment** panel. The panel is based on the current input and output and is divided into:

1. **Your input** — the values, text or choice the learner supplied.
2. **What happened** — the result actually produced by this demo.
3. **Why it happened** — the rule, calculation or simulation logic responsible for the result.
4. **What to learn** — the concept and the important limitation of the demonstration.

Examples:
- Level 1 reports the actual chatbot input, matched rule and returned reply.
- Level 2 reports the actual KNN prediction, the three nearest examples, their distances and majority vote.
- Level 3 shows each input's weighted contribution, the weighted sum and sigmoid output.
- Level 5 explains that the displayed token weights are illustrative and are not learned transformer attention scores.
- Level 8 explains that the selected visual description is a preset input, not an uploaded image processed by a vision model.

This explanation layer is educational, deterministic frontend logic. It is not an LLM-generated interpretation.

## 6. File-by-file guide

### Project root

| File / folder | Purpose and working condition |
|---|---|
| `pom.xml` | Maven project definition. Declares Spring Boot parent 3.5.6, Java 21, `spring-boot-starter-web`, test dependencies and the Spring Boot Maven plugin. Maven uses it to build the executable JAR. |
| `Dockerfile` | Multi-stage container build. The first stage uses Maven with Temurin JDK 21 to package the application; the runtime stage uses a smaller Temurin 21 JRE image and starts the JAR. |
| `render.yaml` | Render Blueprint configuration. Defines the web service, Docker runtime, free plan and `/` health-check path. |
| `.gitignore` | Excludes generated build output and local/environment files from Git. Keep secrets and API keys out of source control. |
| `README.md` | Main setup, feature, run and deployment documentation. |
| `VOICE_UPGRADE_REPORT.md` | Records the Sarvam voice integration design, personas, configuration and validation limitations. |
| `PROJECT_INTERVIEW_NOTES.md` | This interview guide and file-by-file reference, also served as a static resource for easy access. |
| `scripts/test-sarvam-voices.ps1` | Optional PowerShell utility for generating real Sarvam voice audition samples after `SARVAM_API_KEY` is set in the shell environment. |

### Java backend — `src/main/java/com/aievolution`

| File | Responsibility | How it works |
|---|---|---|
| `AiEvolutionApplication.java` | Spring Boot entry point. | Its `main` method calls `SpringApplication.run`. `@SpringBootApplication` enables component scanning and auto-configuration. |
| `ChatController.java` | Rule-based chatbot REST API. | Exposes `POST /api/chat`. It validates the message, checks user-provided custom rules first, then checks built-in greeting, price, help and farewell rules. It returns a `ChatResponse` containing reply, matched rule and explanation. It does not call an LLM. |
| `VoiceController.java` | Sarvam text-to-speech REST API. | Exposes `POST /api/voice`. It validates text and length, selects a speaker based on Kids/Developer mode and English/Tamil language, sends a REST request to Sarvam Bulbul V4 Flash and returns the first audio result as Base64 WAV. API credentials are read from environment-backed configuration. |

### Application configuration

| File | Responsibility |
|---|---|
| `src/main/resources/application.properties` | Sets the server port from `${PORT:8081}` and configures the Sarvam API key, model and voice personas using environment-variable placeholders. Do not hardcode credentials here. |

### Frontend — `src/main/resources/static`

| File | Responsibility | How it works |
|---|---|---|
| `index.html` | Main page structure. | Defines the header, level navigation, welcome dashboard, Milo mascot, learning tabs, Level 1 and Level 2 activities, advanced experiment host, lesson/code panels, progress cards, exam and certificate containers. It loads `style.css`, `app.js` and `evolution.js`. |
| `style.css` | Visual design and responsive layout. | Defines the dark colour palette, typography, dashboard cards, buttons, activity panels, experiment explanation cards, certificate styles and responsive breakpoints. The interface is dark-theme-only. |
| `app.js` | Main learning application logic. | Owns the ten level descriptions, level navigation/unlocking, Play/Learn/Code content, rule-chat UI, microphone capture, Sarvam TTS request and browser voice fallback, KNN calculations, advanced experiment handlers, completion checks and XP awards. It creates the input-aware experiment explanation panels. |
| `evolution.js` | Evolution Hub features. | Owns Milo's offline keyword-based helper, prompt-design Playground, achievements/progress refresh, final assessment, certificate display/printing and the dark-only theme initialisation. |
| `images/milo-mascot.png` | Mascot artwork. | Used by the welcome dashboard and Milo presentation areas. |
| `PROJECT_INTERVIEW_NOTES.md` | In-app technical notes. | Static Markdown documentation available from the page footer and directly by URL. |

### Tests — `src/test/java/com/aievolution`

| File | Purpose |
|---|---|
| `ChatControllerTest.java` | Tests rule-based chatbot request validation and response matching. |
| `VoiceControllerTest.java` | Tests voice request validation and voice profile/persona selection behaviour. |

Run tests with `mvn clean test`. A successful JavaScript syntax check is useful but does not replace the Maven test suite or a live Sarvam integration test.

## 7. Important algorithms and concepts

### Rule-based chatbot (Level 1)

The backend normalises the incoming message to lowercase, checks custom rules in order, then checks predefined conditions. The first match returns a fixed response. If nothing matches, the ELSE response is returned. This is deterministic condition matching, not machine learning or natural-language understanding.

### K-Nearest Neighbours (Level 2)

The browser tokenises the message into words and represents it as a vector of word counts over a small vocabulary. It computes Euclidean distance to each labelled training example, sorts by distance, selects the nearest three and applies majority voting. This is a teaching dataset and not a production spam classifier.

### Neuron forward pass (Level 3)

The activity calculates `z = x1*w1 + x2*w2 + bias`, then computes `sigmoid(z) = 1 / (1 + e^-z)`. The weights are fixed; the activity demonstrates inference arithmetic and does not train a network.

### Deep learning (Level 4)

A conceptual walkthrough displays how representations can pass through multiple layers. It does not run a trained deep-learning framework or extract real image/audio/text features.

### Transformer attention (Level 5)

The interface displays normalised illustrative token weights. Its scoring rule is intentionally simple and is not computed from learned query/key vectors. Real transformer attention uses query-key similarity and a softmax normalisation before combining value vectors.

### Generative AI / prompt design (Level 6 and Playground)

The app demonstrates prompt structure and output-format selection using local templates. It does not send prompts to a generative model. A live LLM integration would require a provider adapter, credentials, server-side request handling, rate limits and safety controls.

### LLM next-token prediction (Level 7)

The UI displays fixed illustrative candidate tokens and probabilities. A real autoregressive LLM calculates a distribution from model parameters and the current context, samples/selects a token, appends it and repeats.

### Multimodal AI (Level 8)

The activity combines a preset visual description and a text question in a fixed simulation. It does not upload or analyse image pixels.

### AI agent (Level 9)

The activity walks through a fixed three-step plan. It does not connect to external tools. Real tool-using agents need permission checks, bounded actions, error handling, monitoring and human approval where appropriate.

### Responsible AI (Level 10)

The activity asks the learner to assess a school-support scenario. It encourages limited pilots, privacy, teacher review, transparency and appeal paths rather than automatic high-impact decisions.

## 8. API contracts

### `POST /api/chat`

Example request:

```json
{
  "message": "hello Milo",
  "customRules": [
    { "keyword": "project", "response": "Let's explore AI Evolution." }
  ]
}
```

Response shape:

```json
{
  "reply": "Hello! Welcome. What would you like to know?",
  "matchedRule": "IF message contains a greeting",
  "explanation": "A greeting keyword matched a predefined condition."
}
```

### `POST /api/voice`

Example request:

```json
{
  "text": "Welcome to AI Evolution!",
  "language": "en-IN",
  "mode": "kids"
}
```

Response shape:

```json
{
  "audioBase64": "BASE64_ENCODED_AUDIO",
  "mimeType": "audio/wav"
}
```

The Sarvam key remains on the server. It must never be sent to browser JavaScript or committed to Git.

## 9. State and data storage

The current implementation has no user accounts or relational database. Completed level IDs, XP and certificate pass/score state are stored in browser `localStorage`. This means the same browser profile can restore progress after a refresh, but progress does not sync between devices and users can clear or modify local browser data. A production multi-user certificate system should use authenticated accounts, server-side persistence, unique certificate records and a public verification endpoint.

## 10. Run locally and deploy

### Local Windows / macOS / Linux

Requirements: JDK 21 and Maven 3.9+.

```bash
mvn clean test
mvn spring-boot:run
```

Open the port configured by `application.properties` (default `http://localhost:8081`). If `PORT` is set, Spring Boot uses that port instead.

PowerShell Sarvam setup:

```powershell
$env:SARVAM_API_KEY = "YOUR_SARVAM_API_KEY"
mvn spring-boot:run
```

### Render

Push the `ai-evolution` project folder to GitHub, create a Render Blueprint from the repository, and deploy using `render.yaml`. Render builds the Docker image and starts the Spring Boot JAR. Add `SARVAM_API_KEY` in Render's environment settings to enable voice. Do not put the key in GitHub or in frontend code.

## 11. Interview questions and sample answers

**Q1. Why did you choose Spring Boot?**  
Spring Boot provides a quick way to create a Java REST backend, configure embedded web hosting and serve the static frontend from the same deployable application. It also integrates with Maven and provides a clear controller-based API structure.

**Q2. Is this a real AI application?**  
It is an AI education platform with a mixture of real algorithmic demonstrations and conceptual simulations. The KNN example performs actual distance calculations over a small dataset. The rule chatbot is deterministic. Several advanced activities are explicitly labelled as simulations, not trained models. Sarvam is a real external TTS service.

**Q3. How does the frontend communicate with the backend?**  
The browser uses the Fetch API to send JSON POST requests to `/api/chat` and `/api/voice`. Spring MVC maps those requests to controller methods and serialises response records as JSON.

**Q4. How is the Sarvam API key protected?**  
The key is read from a server-side environment variable and used by `VoiceController`. The browser never receives the credential. In deployment it is configured as a secret environment variable in Render.

**Q5. Why use vanilla JavaScript instead of React?**  
The project has a relatively small frontend and does not need a separate component build pipeline. Vanilla JavaScript keeps deployment simple and allows Spring Boot to serve the complete app as static resources. React could be introduced later if the UI grows substantially.

**Q6. How does the KNN classifier work?**  
It vectorises the message using word counts, calculates Euclidean distance to the labelled examples, selects the three closest neighbours and predicts the majority label. It is a small educational example and has limitations because of its tiny dataset and simple representation.

**Q7. How does the project store progress?**  
It stores completed level IDs, XP and certificate state in browser localStorage. This is simple and avoids requiring a database, but it is browser-specific and not secure enough for verified credentials. Server-side storage and authentication would be required for a production certificate service.

**Q8. What happens if Sarvam is unavailable?**  
The frontend catches the failed voice request and can use the browser's speechSynthesis API as a fallback. The voice controller returns an appropriate service error when the API key is missing or the provider request fails.

**Q9. What are the current limitations?**  
Milo is a rule-based/offline guide rather than an open-ended LLM companion. The Playground uses local prompt templates. Some higher AI levels are conceptual simulations. Progress is local only, and the certificate is not externally accredited. These boundaries are communicated in the UI and documentation.

**Q10. What would you improve next?**  
I would add a provider-independent LLM service for Milo and the Playground, persist progress and certificates in a database, add authentication and public certificate verification, expand automated tests and add more realistic experiments backed by carefully selected models or APIs.

## 12. How to present the project honestly

Use phrases such as **interactive AI learning platform**, **KNN educational classifier**, **rule-based chatbot**, **conceptual transformer simulation**, and **Sarvam-powered text-to-speech integration**. Avoid saying that every level is a trained AI model, that the app has a production LLM chatbot, or that its certificate is accredited. Clear technical boundaries make the project explanation stronger in interviews.
