const offScreeMenu = document.querySelector(".off-screen-menu");

function onToggleMenu(e) {
  console.log(e.name);
  offScreeMenu.classList.toggle("top-[100%]");
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      console.log(entry.target);
    }
  });
});
document
  .querySelectorAll(".fade-section")
  .forEach((el) => observer.observe(el));
document
  .querySelectorAll(".fade-section2")
  .forEach((el) => observer.observe(el));
document
  .querySelectorAll(".fade-section3")
  .forEach((el) => observer.observe(el));
