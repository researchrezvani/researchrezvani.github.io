const landscape = document.querySelector(".landscape");
const controls = document.querySelector("fieldset");
const choices = controls.querySelectorAll("button");

for (const choice of choices) {
  choice.addEventListener("click", () => {
    landscape.dataset.light = choice.value;
    for (const button of choices) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
  });
}
controls.hidden = false;
