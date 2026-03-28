const btn = document.querySelector(".j-btn-test");
const icons = btn.querySelectorAll("svg");
btn.addEventListener("click", () => {
  icons.forEach((icon) => icon.classList.toggle("active"));
});
