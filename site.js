// Both extras need JavaScript, so they only appear when it runs.
const looks = document.getElementById("looks");
const board = document.getElementById("board");

function paint(look) {
  document.documentElement.dataset.look = look;
  board.src = `images/board-${look}.webp`;
}
looks.hidden = false;
looks.addEventListener("change", (event) => paint(event.target.value));
// Browsers can restore the last choice when someone comes back to the page.
addEventListener("pageshow", () => {
  const chosen = looks.querySelector("input:checked").value;
  if (chosen !== (document.documentElement.dataset.look || "earthy")) paint(chosen);
});

if (navigator.clipboard) {
  for (const block of document.querySelectorAll("pre")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(block.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select the text to copy it";
      }
      setTimeout(() => (button.textContent = "Copy"), 2500);
    });
    block.after(button);
  }
}
