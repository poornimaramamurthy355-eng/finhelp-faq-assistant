/*
 * Quick matcher tests – run with:  node tests/matcher.test.js
 * (from the finhelp folder). No packages required.
 */
var data = require("../js/faq-data.js");
var matcher = require("../js/matcher.js");

var cases = [
  // [question, expected FAQ id or null for fallback]
  ["Can I download a receipt?", "rec-download"],
  ["What is a mock account?", "acc-what-is-mock"],
  ["How do I log in to my mock account?", "acc-access"],
  ["Are mock transactions real?", "acc-transactions-real"],
  ["What should I do if a receipt is missing?", "rec-missing"],
  ["Can I access previous receipts?", "rec-previous"],
  ["Where can I find account settings?", "nav-settings"],
  ["How do I update my profile?", "nav-profile"],
  ["How do I return to the home page?", "nav-home"],
  ["Where can I find the help section?", "nav-help"],
  ["Can you transfer £500 to my savings account?", null],
  ["What is my account balance?", null],
  ["Should I invest in stocks?", null],
  ["What's the weather today?", null],
  ["", null],
];

// Every FAQ question must match itself.
data.FINHELP_FAQS.forEach(function (faq) {
  cases.push([faq.question, faq.id]);
});

var failed = 0;
cases.forEach(function (c) {
  var result = matcher.findBestMatch(c[0], data.FINHELP_FAQS, data.FINHELP_OUT_OF_SCOPE);
  var got = result ? result.faq.id : null;
  var ok = got === c[1];
  if (!ok) failed++;
  console.log((ok ? "PASS" : "FAIL") + "  \"" + c[0] + "\" -> " + got + (ok ? "" : " (expected " + c[1] + ")"));
});

console.log("\n" + (cases.length - failed) + "/" + cases.length + " passed");
process.exit(failed ? 1 : 0);
