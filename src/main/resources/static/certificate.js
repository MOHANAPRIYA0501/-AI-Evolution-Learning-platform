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
  function showCertificate() {
    const area = $("certificateArea");
    area.hidden = false;
    area.innerHTML = `<div class="certificate"><div class="cert-top">AI EVOLUTION · CERTIFICATE OF COMPLETION</div><div class="cert-stars">✦ ✧ ✦</div><h2>Certificate of Achievement</h2><p class="cert-awarded">This certificate is proudly presented to</p><input id="certName" class="cert-name-input" placeholder="Enter learner name" maxlength="70" aria-label="Learner name"><p>for successfully completing the</p><h3>AI Evolution Learning Programme</h3><p>covering ten learning levels from rule-based systems to emerging and advanced AI.</p><div class="cert-meta"><span>Assessment score: ${localStorage.getItem("aie-cert-score") || "80"}%</span><span>Issued: ${new Date().toLocaleDateString()}</span></div><div class="cert-number">Certificate ID: AIE-${new Date().getFullYear()}-${Math.abs(
      [...getCompleted()].reduce((a, b) => a * 31 + b, 7),
    )
      .toString(36)
      .toUpperCase()}</div><p class="cert-sign">AI Evolution Learning Platform</p></div><button class="primary-btn" id="printCertificate">Print / Save as PDF</button><small>Enter the learner name, then choose “Save as PDF” in the print dialog.</small>`;
    $("printCertificate").addEventListener("click", () => {
      const name = $("certName").value.trim();
      if (!name) {
        alert("Please enter the learner name first.");
        $("certName").focus();
        return;
      }
      const cert = area.querySelector(".certificate");
      const old = cert.querySelector(".cert-name-input");
      const span = document.createElement("div");
      span.className = "cert-name";
      span.textContent = name;
      old.replaceWith(span);
      window.print();
    });
  }
  if (localStorage.getItem("aie-cert-passed") === "true") showCertificate();
  else {
    const area = $("certificateArea");
    area.hidden = false;
    area.innerHTML =
      "<p>Pass the final assessment to unlock your certificate.</p>";
  }
})();
