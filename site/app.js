import { sample } from "./sample.js";

const form = document.querySelector("form");
const results = document.querySelector("#results");
const status = document.querySelector("[role=status]");

function resultButton({ text, warning }) {
  const button = document.createElement("button");
  button.textContent = text;
  button.insertAdjacentHTML("beforeend", '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H4q-2 0-2-2V5q0-3 3-3h9q2 0 2 3"/></svg>');
  button.setAttribute("aria-label", `Copy ${text}${warning ? ", outside usual pH range" : ""}`);
  if (warning) button.className = "warning";
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = `Copied ${text}`;
    } catch {
      status.textContent = "Copy failed. Select the value to copy manually.";
      window.getSelection().selectAllChildren(button);
    }
  };
  return button;
}

form.oninput = event => event.target.setCustomValidity("");
form.onsubmit = event => {
  event.preventDefault();
  const values = [];
  for (const input of form.querySelectorAll("input")) {
    const value = Math.round(Number(input.value.replace(",", ".")) * 1000);
    if (!Number.isSafeInteger(value) || Math.abs(value) > 1e15) {
      input.setCustomValidity("Enter a smaller number (up to 10¹² in magnitude).");
      input.reportValidity();
      return;
    }
    values.push(value);
  }
  const samples = sample(...values);
  results.replaceChildren(...samples.map(resultButton));
  status.textContent = samples.some(item => item.warning)
    ? "Red values fall outside pH 0–14. Tap to copy."
    : "Tap a value to copy";
};
form.requestSubmit();
