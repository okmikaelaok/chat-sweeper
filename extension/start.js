ChatSweeperTheme.mount(
  document.documentElement,
  document.getElementById("theme"),
  undefined,
  { key: "chatsweeper:start-theme" },
);

document.getElementById("about").onclick = ChatSweeperDialogs.anchor(
  document.getElementById("about-dialog"),
  document.getElementById("about"),
);
document.getElementById("about-close").onclick = () =>
  document.getElementById("about-dialog").close();

const carousel = document.getElementById("screenshot-carousel");
const slides = [...carousel.querySelectorAll(".carousel-slide")];
const screenshotDialog = document.getElementById("screenshot-dialog");
let selectedSlide = 1;

function selectSlide(index) {
  selectedSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    const offset = (slideIndex - selectedSlide + slides.length) % slides.length;
    slide.dataset.position =
      offset === 0
        ? "current"
        : offset === 1
          ? "next"
          : offset === slides.length - 1
            ? "previous"
            : "hidden";
    slide.hidden = slide.dataset.position === "hidden";
    slide.setAttribute(
      "aria-label",
      (offset === 0 ? "Expand " : "Show ") +
        slide.dataset.caption +
        " screenshot",
    );
    if (offset === 0) slide.setAttribute("aria-current", "true");
    else slide.removeAttribute("aria-current");
  });
  document.getElementById("carousel-caption").textContent =
    slides[selectedSlide].dataset.caption +
    " · " +
    (selectedSlide + 1) +
    " of " +
    slides.length;
}

function expandSlide() {
  const selectedImage = slides[selectedSlide].querySelector("img");
  const expandedImage = document.getElementById("screenshot-image");
  expandedImage.src = selectedImage.src;
  expandedImage.alt = selectedImage.alt;
  document.getElementById("screenshot-title").textContent =
    slides[selectedSlide].dataset.caption;
  screenshotDialog.showModal();
  document.getElementById("screenshot-close").focus({ preventScroll: true });
}

slides.forEach((slide, index) => {
  slide.onclick = () =>
    index === selectedSlide ? expandSlide() : selectSlide(index);
});
document.getElementById("carousel-previous").onclick = () =>
  selectSlide(selectedSlide - 1);
document.getElementById("carousel-next").onclick = () =>
  selectSlide(selectedSlide + 1);
document.getElementById("carousel-expand").onclick = expandSlide;
carousel.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  selectSlide(selectedSlide + (event.key === "ArrowRight" ? 1 : -1));
});
document.getElementById("screenshot-close").onclick = () =>
  screenshotDialog.close();
screenshotDialog.addEventListener("click", (event) => {
  if (event.target !== screenshotDialog) return;
  const bounds = screenshotDialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    screenshotDialog.close();
});
