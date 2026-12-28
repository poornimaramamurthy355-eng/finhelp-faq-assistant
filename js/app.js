/*
 * FinHelp – App logic (UI)
 * ------------------------
 * Renders the chat, suggestions, demo buttons and FAQ browser.
 * All text is inserted with textContent, so user input is never run as HTML.
 */

(function () {
  "use strict";

  var DEMO_SUPPORTED = "Can I download a receipt?";
  var DEMO_UNSUPPORTED = "Can you transfer £500 to my savings account?";
  var SUGGESTED_IDS = ["acc-what-is-mock", "rec-where", "nav-settings", "acc-transactions-real"];
  var WELCOME_TEXT =
    "Hi, I'm FinHelp. Ask me about mock account features, receipts or platform navigation. " +
    "I only answer from a small sample FAQ, and I can't give financial advice or perform transactions.";

  /* ---------- DOM references ---------- */
  var transcript = document.getElementById("chat-transcript");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var clearBtn = document.getElementById("clear-chat-btn");
  var chipRow = document.getElementById("suggestion-chips");
  var faqBrowser = document.getElementById("faq-browser");
  var messageCount = 0;

  /* ---------- Small helpers ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function findFaq(id) {
    return FINHELP_FAQS.find(function (f) { return f.id === id; });
  }

  function scrollToBottom() {
    transcript.scrollTop = transcript.scrollHeight;
  }

  /* ---------- Message rendering ---------- */
  function addRow(role, content) {
    messageCount += 1;
    var row = el("div", "msg-row msg-row-" + role);
    row.setAttribute("data-testid", "chat-message-" + role);
    row.appendChild(content);
    transcript.appendChild(row);
    scrollToBottom();
    return row;
  }

  function addUserMessage(text) {
    addRow("user", el("div", "bubble bubble-user", text));
  }

  function addWelcomeMessage() {
    var bubble = el("div", "bubble bubble-bot", WELCOME_TEXT);
    bubble.setAttribute("data-testid", "welcome-message");
    addRow("bot", bubble);
  }

  function addAnswerMessage(faq) {
    var card = el("div", "bubble bubble-bot answer-card");
    card.setAttribute("data-testid", "bot-answer-card");

    var meta = el("div", "answer-meta");
    var badge = el("span", "badge badge-success");
    badge.setAttribute("data-testid", "answer-source-topic");
    badge.textContent = "Source: " + FINHELP_TOPICS[faq.topic];
    var demo = el("span", "badge badge-demo", "Illustrative demo content");
    demo.setAttribute("data-testid", "answer-demo-label");
    meta.appendChild(badge);
    meta.appendChild(demo);

    var matched = el("p", "answer-faq", "FAQ: " + faq.question);
    matched.setAttribute("data-testid", "answer-faq-question");
    var body = el("p", "answer-text", faq.answer);
    body.setAttribute("data-testid", "answer-text");

    card.appendChild(meta);
    card.appendChild(matched);
    card.appendChild(body);
    addRow("bot", card);
  }

  function addFallbackMessage() {
    var card = el("div", "bubble bubble-bot fallback-card");
    card.setAttribute("data-testid", "bot-fallback-card");
    var title = el("span", "badge badge-warning", "Not in help material");
    var body = el("p", "answer-text", FINHELP_FALLBACK_MESSAGE);
    body.setAttribute("data-testid", "fallback-text");
    card.appendChild(title);
    card.appendChild(body);
    addRow("bot", card);
  }

  /* ---------- Core flow: ask a question ---------- */
  function ask(question) {
    var text = String(question || "").trim();
    if (!text) {
      input.focus();
      return;
    }
    addUserMessage(text);
    var match = FinHelpMatcher.findBestMatch(text, FINHELP_FAQS, FINHELP_OUT_OF_SCOPE);
    if (match) {
      addAnswerMessage(match.faq);
    } else {
      addFallbackMessage();
    }
  }

  function clearChat() {
    transcript.textContent = "";
    messageCount = 0;
    addWelcomeMessage();
    input.value = "";
    input.focus();
  }

  /* ---------- Static UI: chips, demo buttons, FAQ browser ---------- */
  function renderSuggestions() {
    SUGGESTED_IDS.forEach(function (id) {
      var faq = findFaq(id);
      if (!faq) return;
      var chip = el("button", "chip", faq.question);
      chip.type = "button";
      chip.setAttribute("data-testid", "suggestion-chip-" + id);
      chip.addEventListener("click", function () { ask(faq.question); });
      chipRow.appendChild(chip);
    });
  }

  function renderDemoButtons() {
    document.getElementById("demo-supported-text").textContent = "“" + DEMO_SUPPORTED + "”";
    document.getElementById("demo-unsupported-text").textContent = "“" + DEMO_UNSUPPORTED + "”";
    document.getElementById("demo-supported-btn").addEventListener("click", function () { ask(DEMO_SUPPORTED); });
    document.getElementById("demo-unsupported-btn").addEventListener("click", function () { ask(DEMO_UNSUPPORTED); });
  }

  function renderFaqBrowser() {
    Object.keys(FINHELP_TOPICS).forEach(function (topicKey, index) {
      var group = el("details", "faq-group");
      group.setAttribute("data-testid", "faq-group-" + topicKey);
      if (index === 0) group.open = true;

      var summary = el("summary", "faq-summary");
      summary.appendChild(el("span", "", FINHELP_TOPICS[topicKey]));
      var count = FINHELP_FAQS.filter(function (f) { return f.topic === topicKey; }).length;
      summary.appendChild(el("span", "faq-count", String(count)));
      group.appendChild(summary);

      var list = el("ul", "faq-list");
      FINHELP_FAQS.filter(function (f) { return f.topic === topicKey; }).forEach(function (faq) {
        var item = el("li");
        var btn = el("button", "faq-item", faq.question);
        btn.type = "button";
        btn.setAttribute("data-testid", "faq-item-" + faq.id);
        btn.addEventListener("click", function () {
          ask(faq.question);
          if (window.matchMedia("(max-width: 900px)").matches) {
            transcript.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        item.appendChild(btn);
        list.appendChild(item);
      });
      group.appendChild(list);
      faqBrowser.appendChild(group);
    });
  }

  /* ---------- Event wiring ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value;
    input.value = "";
    ask(value);
  });
  clearBtn.addEventListener("click", clearChat);

  renderSuggestions();
  renderDemoButtons();
  renderFaqBrowser();
  addWelcomeMessage();
})();
