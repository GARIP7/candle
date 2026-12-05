// The "js" class lets CSS hide the menu only when JavaScript is working
document.documentElement.classList.add("js");

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const mainNav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Forms: the browser checks the fields first, nothing is sent to a server
document.querySelectorAll(".demo-form").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.querySelector(".form-note").textContent =
      "Thanks! This is a demo form, so nothing was sent.";
    form.reset();
  });
});
