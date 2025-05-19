document.addEventListener("DOMContentLoaded", () => {
  //menu ovh
  const nav = document.querySelector(".header_wrp");
  const menuBtn = document.querySelector(".menu_btn");
  const body = document.documentElement.querySelector("body");
  const lines = document.querySelectorAll(".hamburger_5_line");
  menuBtn.addEventListener("click", () => {
    if (menuBtn.classList.contains("w--open")) {
      body.classList.remove("ovh");
    } else {
      body.classList.add("ovh");
      nav.style.color = "black";
      nav.style.backgroundColor = "white";
      lines.forEach((line) => {
        line.style.backgroundColor = "black";
      });
    }
  });

  setTimeout(() => {
    const pidlojka = document.querySelector("#w-nav-overlay-1");
    console.log(pidlojka);

    if (pidlojka) {
      const navigation = document.querySelector(".w-nav-menu");

      pidlojka.addEventListener("click", (e) => {
        if (e.target && e.target !== navigation) {
          console.log("click");
          body.classList.remove("ovh");
        }
      });
    } else {
      console.log("Підложку не знайдено");
    }
  }, 200);
});

//search
const searchInput = document.querySelector(".search_nav-input");

searchInput.addEventListener("focus", () => {
  const navMenu = searchInput.closest(".nav_menu-pc"); // Finds the parent nav_menu
  if (navMenu) {
    navMenu.style.gap = "2.5rem"; // Set gap when the input is focused
  }
});

searchInput.addEventListener("blur", () => {
  const navMenu = searchInput.closest(".nav_menu-pc");
  if (navMenu) {
    navMenu.style.gap = "7.5rem"; // Reset gap when the input loses focus
  }
});
