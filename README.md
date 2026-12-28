# FinHelp – Financial Help-Centre Assistant

A small, responsive customer-support chatbot built with **plain HTML, CSS and vanilla JavaScript**.
It answers questions from a 15-question sample FAQ using keyword matching. If it can't find a match, it shows a safe fallback message.

> **Illustrative demo content only.** No official help-centre documents were supplied.
> Every FAQ answer is sample text, **not** verified financial instructions. FinHelp never gives
> financial advice and never performs financial transactions.

---

## Features

- Chat interface with a text input, a **Send** button and Enter-to-send
- 15 sample FAQs, with 5 in each topic: **Account features (mock)**, **Receipts** and **Platform navigation**
- Keyword-based question matching in vanilla JavaScript (`js/matcher.js`)
- Every supported answer shows its **source FAQ topic** (green badge) and an **"Illustrative demo content"** label
- Unsupported questions show this amber fallback message:
  *"I couldn't find this information in my available help material. Please contact customer support."*
- Questions about financial actions or advice (transfer, pay, invest, balance, loan…) always get the fallback
- Suggested-question chips, a **Clear chat** button and a browsable FAQ list
- Two **demo buttons**: one supported question and one unsupported question
- Mobile responsive, with no frameworks, backend, database or paid API

## Project structure

```
finhelp/
├── index.html             # Page layout (header, chat, sidebar)
├── css/styles.css         # All styling (colour variables at the top)
├── js/faq-data.js         # Sample FAQ data, out-of-scope terms, fallback text
├── js/matcher.js          # Keyword matching logic (no DOM code)
├── js/app.js              # UI: renders messages, chips, demo buttons, FAQ list
├── tests/matcher.test.js  # Node tests for the matcher (no packages needed)
└── package.json           # Only defines "npm test"; there are no dependencies
```

The scripts are loaded in order: data → matcher → app. They are regular `<script>` tags rather than ES modules, so the site also works when you open the file directly.

## How to run

**Option 1: open the file.** Double-click `index.html` to open it in any modern browser.

**Option 2: use a local static server (recommended).**

```bash
cd finhelp
python3 -m http.server 8080
# then visit http://localhost:8080
```

(`npx serve .` works too.)

**Run the matcher tests** (requires Node.js):

```bash
cd finhelp
node tests/matcher.test.js     # or: npm test
```

## How the matching works

1. **Normalise:** the question is lower-cased, punctuation is removed and some phrases are joined (for example, "log in" becomes `login`).
2. **Tokenise and stem:** the text is split into words and a trailing "s" is removed (`receipts` becomes `receipt`).
3. **Safety check:** if any word is in `FINHELP_OUT_OF_SCOPE` (transfer, invest, balance, …), the app returns the fallback.
4. **Score each FAQ:** each matching `keyword` is worth **2 points** and each matching `context` word is worth **1 point**.
5. **Decide:** the highest-scoring FAQ is used only if it reaches **3 points** (`MIN_SCORE`). Otherwise the app shows the fallback.

The assistant only displays the stored answer text. It never generates or guesses new answers.

## Demonstration

| Type | Question | Result |
|------|----------|--------|
| ✅ Supported | "Can I download a receipt?" | Green **Source: Receipts** badge, "Illustrative demo content" label and the sample answer |
| ⚠️ Unsupported | "Can you transfer £500 to my savings account?" | Amber card: *"I couldn't find this information in my available help material. Please contact customer support."* |

Both questions are one click away in the **Quick demonstration** panel.

## Adding or editing an FAQ

Add an object to `FINHELP_FAQS` in `js/faq-data.js`:

```js
{
  id: "rec-email",
  topic: "receipts",                       // account | receipts | navigation
  question: "Can I email a receipt?",
  answer: "Illustrative example answer…",
  keywords: ["receipt", "email"],          // 2 points each
  context: ["send", "share"],              // 1 point each
}
```

It appears automatically in the FAQ browser. Run the tests afterwards.
