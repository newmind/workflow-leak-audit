const form = document.querySelector("#scope-form");
const output = document.querySelector("#scope-output");

function buildScope() {
  const workflow = document.querySelector("#workflow").value.trim();
  const tools = document.querySelector("#tools").value.trim();
  const pain = document.querySelector("#pain").value.trim();

  output.value = [
    `Scope: audit "${workflow}" across ${tools}.`,
    "",
    `Current pain: ${pain}`,
    "",
    "Deliverable: map the workflow, identify 3-5 leaks, rank the first fix, and return a short implementation scope.",
    "",
    "Price: $300 fixed audit. PayPal invoice or marketplace contract after scope acceptance."
  ].join("\n");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildScope();
});

buildScope();
