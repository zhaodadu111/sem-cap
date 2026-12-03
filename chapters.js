const player = document.querySelector("#demo-player");
const chapters = document.querySelector(".chapters");
const buttons = [...chapters.querySelectorAll("[data-start]")];
const starts = buttons.map(button => Number(button.dataset.start));

function indicateChapter() {
  const active = starts.findLastIndex(start => start <= player.currentTime);
  buttons.forEach((button, index) => {
    if (index === active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

chapters.addEventListener("click", event => {
  const button = event.target.closest("button[data-start]");
  if (!button) return;
  player.currentTime = Number(button.dataset.start);
  player.play().catch(() => {
    // Native controls remain available when a browser requires another gesture.
  });
});

player.addEventListener("timeupdate", indicateChapter);
player.addEventListener("seeked", indicateChapter);
indicateChapter();
chapters.hidden = false;
