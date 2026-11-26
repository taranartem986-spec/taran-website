// Спільні скрипти сайту: мобільне меню, кнопка «вгору».
document.addEventListener("DOMContentLoaded", function () {
  // Мобільне меню
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Кнопка «вгору»
  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Вгору");
  toTop.textContent = "↑";
  document.body.appendChild(toTop);
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 400);
  });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
  });

  // Поточний рік у підвалі
  var year = document.querySelector(".year");
  if (year) year.textContent = new Date().getFullYear();
});
