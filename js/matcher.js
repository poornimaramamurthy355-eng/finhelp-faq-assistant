/*
 * FinHelp – Keyword matcher
 * -------------------------
 * Turns a user question into normalised words, scores every FAQ, and returns
 * the best FAQ only when it is a confident match. Otherwise it returns null so
 * the app shows the fallback message. It never generates new answers.
 */

var FinHelpMatcher = (function () {
  var MIN_SCORE = 3; // minimum points an FAQ needs to be chosen
  var KEYWORD_POINTS = 2;
  var CONTEXT_POINTS = 1;

  /* Turn common multi-word phrases into single tokens before splitting. */
  var PHRASES = [
    [/\blog ?in\b|\bsign ?in\b|\blogon\b/g, "login"],
    [/\bhome ?page\b/g, "homepage"],
    [/\bcan'?t\b/g, "cant"],
  ];

  /* Very simple stemming: "receipts" -> "receipt", "settings" -> "setting". */
  function stem(word) {
    if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) {
      return word.slice(0, -1);
    }
    return word;
  }

  /* Lower-case, remove punctuation, split into a list of stemmed words. */
  function tokenize(text) {
    var cleaned = String(text || "").toLowerCase();
    PHRASES.forEach(function (pair) {
      cleaned = cleaned.replace(pair[0], pair[1]);
    });
    cleaned = cleaned.replace(/[^a-z0-9\s]/g, " ");
    return cleaned.split(/\s+/).filter(Boolean).map(stem);
  }

  /* Score one FAQ against a set of question words. */
  function scoreFaq(faq, words) {
    var score = 0;
    faq.keywords.forEach(function (k) {
      if (words.has(stem(k))) score += KEYWORD_POINTS;
    });
    faq.context.forEach(function (c) {
      if (words.has(stem(c))) score += CONTEXT_POINTS;
    });
    return score;
  }

  /*
   * Find the best FAQ for a question.
   * Returns { faq, score } for a confident match, or null for the fallback.
   */
  function findBestMatch(question, faqs, outOfScope) {
    var words = new Set(tokenize(question));
    if (words.size === 0) return null;

    // Safety rule: financial actions/advice are always out of scope.
    var blocked = (outOfScope || []).some(function (term) {
      return words.has(stem(term));
    });
    if (blocked) return null;

    var best = null;
    faqs.forEach(function (faq) {
      var score = scoreFaq(faq, words);
      if (!best || score > best.score) best = { faq: faq, score: score };
    });

    return best && best.score >= MIN_SCORE ? best : null;
  }

  return {
    MIN_SCORE: MIN_SCORE,
    tokenize: tokenize,
    scoreFaq: scoreFaq,
    findBestMatch: findBestMatch,
  };
})();

/* Allow Node.js to load this file for the matcher tests (ignored by browsers). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = FinHelpMatcher;
}
