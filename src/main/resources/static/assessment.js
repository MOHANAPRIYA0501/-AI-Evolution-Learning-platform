"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const getCompleted = () => {
    try {
      return new Set(
        JSON.parse(localStorage.getItem("aie-completed") || "[]").map(Number),
      );
    } catch {
      return new Set();
    }
  };
  const questions = [
    [
      "Which system follows explicitly written IF/ELSE rules?",
      ["Rule-based AI", "Deep learning", "A transformer", "An AI agent"],
      0,
      "Rule-based AI follows instructions written by a developer.",
    ],
    [
      "What does supervised learning use?",
      [
        "Only random numbers",
        "Labelled examples",
        "No data",
        "A browser microphone",
      ],
      1,
      "Supervised learning learns patterns from examples that include labels.",
    ],
    [
      "What is a neuron in a neural network?",
      [
        "A database table",
        "A connected computational unit",
        "A web server",
        "A file format",
      ],
      1,
      "A neuron combines inputs, weights and a bias, then applies an activation function.",
    ],
    [
      "What is deep learning commonly built with?",
      [
        "Multi-layer neural networks",
        "Only keyword rules",
        "Spreadsheets alone",
        "HTML forms",
      ],
      0,
      "Deep learning uses neural networks with multiple layers.",
    ],
    [
      "What do transformers use to relate tokens?",
      ["Attention", "File compression", "GPS", "Sorting only"],
      0,
      "Attention helps a transformer weigh relationships between tokens.",
    ],
    [
      "What is a prompt?",
      [
        "A database password",
        "An instruction or input given to an AI model",
        "A computer monitor",
        "A training label only",
      ],
      1,
      "A prompt guides the task or response requested from a model.",
    ],
    [
      "What is a token in an LLM?",
      [
        "A unit of text processing",
        "A network cable",
        "A user account",
        "A video frame only",
      ],
      0,
      "Models process text as tokens, which may be words, parts of words or symbols.",
    ],
    [
      "What does multimodal AI work with?",
      [
        "Only numbers",
        "Multiple data types such as text, image or audio",
        "Only HTML",
        "Only databases",
      ],
      1,
      "Multimodal systems can process or combine more than one modality.",
    ],
    [
      "What is a typical AI agent capability?",
      [
        "Plan and use tools toward a goal",
        "Only display a static page",
        "Always act without limits",
        "Replace all human review",
      ],
      0,
      "An agent can interpret a goal, use tools and plan steps within constraints.",
    ],
    [
      "Which is a responsible AI safeguard?",
      [
        "Collect all personal data",
        "Remove human oversight",
        "Privacy protection and human review",
        "Hide model limitations",
      ],
      2,
      "Privacy, reliability, transparency and human oversight are important safeguards.",
    ],
  ];
  function renderExam() {
    const area = $("examArea");
    area.hidden = false;
    area.innerHTML = "";
    const form = document.createElement("form");
    form.id = "certExamForm";
    const title = document.createElement("h4");
    title.textContent = "10 questions";
    form.append(title);
    questions.forEach((q, i) => {
      const field = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = `${i + 1}. ${q[0]}`;
      field.append(legend);
      q[1].forEach((option, j) => {
        const label = document.createElement("label");
        label.className = "exam-option";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "q" + i;
        radio.value = j;
        radio.required = true;
        label.append(radio, document.createTextNode(" " + option));
        field.append(label);
      });
      form.append(field);
    });
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "primary-btn";
    submit.textContent = "Submit assessment";
    form.append(submit);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      let score = 0;
      questions.forEach((q, i) => {
        if (Number(data.get("q" + i)) === q[2]) score++;
      });
      const percent = score * 10;
      const result = document.createElement("div");
      result.className = "exam-result";
      result.textContent =
        `Your score: ${score}/10 (${percent}%). ` +
        (percent >= 80
          ? "Congratulations! You passed."
          : "You need 80% to pass. Review the lessons and try again.");
      area.append(result);
      if (percent >= 80) {
        localStorage.setItem("aie-cert-passed", "true");
        localStorage.setItem("aie-cert-score", String(percent));
        showCertificateLink();
        submit.disabled = true;
      }
    });
    area.append(form);
  }
  function showCertificateLink() {
    const link = document.createElement("a");
    link.className = "primary-btn page-btn";
    link.href = "certificate.html";
    link.textContent = "View my certificate";
    $("examArea").append(link);
  }
  function showMessage(text) {
    const area = $("examArea");
    area.hidden = false;
    const p = document.createElement("p");
    p.textContent = text;
    area.append(p);
  }
  if (localStorage.getItem("aie-cert-passed") === "true") {
    showMessage("You have already passed the final assessment.");
    showCertificateLink();
  } else if (getCompleted().size < 10) {
    showMessage(
      "Complete all ten learning levels to unlock the final assessment.",
    );
  } else renderExam();
})();
