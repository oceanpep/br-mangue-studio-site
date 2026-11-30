const button = document.querySelector("#copy-citation");
const citation = document.querySelector("#citation-text");
const status = document.querySelector("#citation-status");

button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent.trim());
    status.textContent = button.dataset.success;
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = button.dataset.fallback;
  }
});
