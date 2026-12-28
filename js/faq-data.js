/*
 * FinHelp – Sample FAQ knowledge base
 * ------------------------------------
 * IMPORTANT: No official help-centre documents were supplied for this project.
 * Every answer below is ILLUSTRATIVE DEMO CONTENT written for a prototype.
 * It is NOT verified financial guidance and does NOT describe a real platform.
 *
 * How matching uses this data (see matcher.js):
 *   - keywords: distinctive words for this FAQ   -> worth 2 points each
 *   - context:  supporting words for this FAQ    -> worth 1 point each
 *   An FAQ needs at least 3 points to be chosen (MIN_SCORE in matcher.js).
 */

var FINHELP_TOPICS = {
  account: "Account features (mock)",
  receipts: "Receipts",
  navigation: "Platform navigation",
};

var FINHELP_FAQS = [
  /* ---------- 1. Account features (mock) ---------- */
  {
    id: "acc-what-is-mock",
    topic: "account",
    question: "What is a mock account?",
    answer:
      "A mock account is a practice account used for demonstration purposes. It shows how account features might look and behave, but it is not connected to real money or a real financial institution.",
    keywords: ["mock", "demo", "practice", "sandbox", "pretend", "fake"],
    context: ["account", "what", "mean", "meaning", "explain", "definition", "purpose"],
  },
  {
    id: "acc-access",
    topic: "account",
    question: "How do I access my mock account?",
    answer:
      "In this demo, you would access your mock account by signing in and selecting \"My Account\" from the main dashboard. This is an example flow only and may differ on a real platform.",
    keywords: ["access", "login", "open", "enter", "reach"],
    context: ["mock", "account", "how", "get", "into"],
  },
  {
    id: "acc-reset",
    topic: "account",
    question: "Can I reset my mock account?",
    answer:
      "In this demo, a mock account could be reset from Account Settings using a \"Reset mock data\" option. Resetting would only clear sample demo data. This is an illustrative example only.",
    keywords: ["reset", "restart", "wipe", "clear", "erase"],
    context: ["mock", "account", "data", "again", "fresh", "over"],
  },
  {
    id: "acc-transactions-real",
    topic: "account",
    question: "Are mock transactions real?",
    answer:
      "No. Mock transactions are sample entries used for demonstration only. They do not move real money and have no real-world financial effect.",
    keywords: ["real", "transaction", "genuine", "actual", "money"],
    context: ["mock", "account", "are", "is"],
  },
  {
    id: "acc-activity",
    topic: "account",
    question: "Can I view my mock account activity?",
    answer:
      "In this demo, mock account activity would appear under the \"Activity\" tab of your mock account, listing sample entries by date. This is an illustrative example only.",
    keywords: ["activity", "history", "record", "entries", "log"],
    context: ["mock", "account", "view", "see", "check", "show"],
  },

  /* ---------- 2. Receipts ---------- */
  {
    id: "rec-where",
    topic: "receipts",
    question: "Where can I find my receipts?",
    answer:
      "In this demo, receipts would be listed in the \"Receipts\" section, which you could open from the main navigation menu. This is an illustrative example only.",
    keywords: ["receipt"],
    context: ["where", "find", "locate", "located", "section", "page"],
  },
  {
    id: "rec-view",
    topic: "receipts",
    question: "How can I view a receipt?",
    answer:
      "In this demo, you could view a receipt by opening the \"Receipts\" section and selecting the receipt you want to see. Its details would then appear on screen. This is an illustrative example only.",
    keywords: ["receipt"],
    context: ["view", "see", "look", "read", "display", "show", "check"],
  },
  {
    id: "rec-download",
    topic: "receipts",
    question: "Can I download a receipt?",
    answer:
      "In this demo, an open receipt could include a \"Download\" button that saves a copy (for example, as a PDF). This is an illustrative example only and may not match a real platform.",
    keywords: ["receipt", "download", "save", "pdf", "print", "export"],
    context: ["copy", "file"],
  },
  {
    id: "rec-missing",
    topic: "receipts",
    question: "What should I do if a receipt is missing?",
    answer:
      "If a receipt seems to be missing, first refresh the \"Receipts\" section and check any date filters. If it still does not appear, please contact customer support. This is illustrative demo guidance only.",
    keywords: ["receipt", "missing", "lost", "disappeared", "absent", "gone"],
    context: ["cant", "cannot", "appear", "showing"],
  },
  {
    id: "rec-previous",
    topic: "receipts",
    question: "Can I access previous receipts?",
    answer:
      "In this demo, previous receipts would remain listed in the \"Receipts\" section, where you could filter or sort them by date. This is an illustrative example only.",
    keywords: ["receipt", "previous", "old", "older", "past", "earlier"],
    context: ["history", "access", "all"],
  },

  /* ---------- 3. Platform navigation ---------- */
  {
    id: "nav-dashboard",
    topic: "navigation",
    question: "How do I navigate the dashboard?",
    answer:
      "In this demo, the dashboard would have a main menu listing each section (Home, Account, Receipts, Settings, Help). Selecting an item would open that section. This is an illustrative example only.",
    keywords: ["dashboard", "navigate", "navigation", "menu", "sidebar"],
    context: ["use", "move", "around", "how"],
  },
  {
    id: "nav-settings",
    topic: "navigation",
    question: "Where can I find account settings?",
    answer:
      "In this demo, account settings would be found by selecting \"Settings\" from the main menu or your profile icon. This is an illustrative example only.",
    keywords: ["setting", "preference", "configure", "option"],
    context: ["account", "where", "find", "change"],
  },
  {
    id: "nav-profile",
    topic: "navigation",
    question: "How do I update my profile?",
    answer:
      "In this demo, you could update your profile by opening \"Settings\", choosing \"Profile\", editing your details and selecting \"Save\". This is an illustrative example only.",
    keywords: ["profile", "name", "detail", "photo", "picture", "personal"],
    context: ["update", "edit", "change", "my"],
  },
  {
    id: "nav-home",
    topic: "navigation",
    question: "How do I return to the home page?",
    answer:
      "In this demo, you could return to the home page by selecting the logo or the \"Home\" item in the main menu. This is an illustrative example only.",
    keywords: ["home", "homepage", "main"],
    context: ["return", "back", "go", "page"],
  },
  {
    id: "nav-help",
    topic: "navigation",
    question: "Where can I find the help section?",
    answer:
      "In this demo, the help section would be available from the \"Help\" item in the main menu. You are also using a demo help assistant right now. This is an illustrative example only.",
    keywords: ["help", "faq", "centre", "center"],
    context: ["where", "find", "section", "page"],
  },
];

/*
 * Out-of-scope terms. If a question contains any of these, FinHelp always
 * returns the fallback message, even if other words match an FAQ. This keeps
 * the assistant from appearing to give financial advice or perform
 * financial transactions.
 */
var FINHELP_OUT_OF_SCOPE = [
  "transfer", "send", "pay", "payment", "invest", "investment", "loan",
  "mortgage", "tax", "interest", "rate", "balance", "withdraw", "deposit",
  "crypto", "bitcoin", "stock", "credit", "debit", "card", "bank",
  "insurance", "pension", "advice", "budget", "refund", "fee", "salary",
];

var FINHELP_FALLBACK_MESSAGE =
  "I couldn't find this information in my available help material. Please contact customer support.";

/* Allow Node.js to load this file for the matcher tests (ignored by browsers). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    FINHELP_TOPICS: FINHELP_TOPICS,
    FINHELP_FAQS: FINHELP_FAQS,
    FINHELP_OUT_OF_SCOPE: FINHELP_OUT_OF_SCOPE,
    FINHELP_FALLBACK_MESSAGE: FINHELP_FALLBACK_MESSAGE,
  };
}
