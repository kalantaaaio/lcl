document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn-cta");
  const body = document.documentElement.querySelector("body");
  const pidlojka = document.querySelector(".popup");
  const close = document.querySelector(".close-icon");
  const url = window.location.href;
  const inp = document.querySelector("input[type='hidden']");
  inp.value = url;
  btn.addEventListener("click", () => {
    body.classList.add("ovh");
  });
  if (pidlojka) {
    const form = document.querySelector(".form_wrp");
    pidlojka.addEventListener("click", (e) => {
      if (!form.contains(e.target)) {
        console.log("click");
        close.click();
      }
    });
    close.addEventListener("click", () => {
      body.classList.remove("ovh");
    });
  } else {
    console.log("Підложку не знайдено");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");
  const submit = form.querySelector(".submit");
  const error = form.querySelector(".text-14.is--error");
  const requiredItems = form.querySelectorAll("[data-required]");

  submit.setAttribute("wasClicked", "false");
  requiredItems.forEach((input) => {
    input.setAttribute("isValid", "false");
  });

  submit.addEventListener("click", (e) => {
    submit.setAttribute("wasClicked", "true");
    requiredItems.forEach((input) => {
      checkInput(input);
    });

    let isAllValid = Array.from(requiredItems).every((item) => {
      return item.getAttribute("isValid") === "true";
    });

    if (isAllValid) {
      error.style.display = "none";
    } else {
      e.preventDefault();
      error.style.display = "block";
    }
  });

  function checkInput(input) {
    if (input.value.trim() === "") {
      showErrorInput(input);
      input.setAttribute("isValid", "false");
    } else {
      hideErrorInput(input);
      input.setAttribute("isValid", "true");
    }

    if (input.getAttribute("data-type") === "email") {
      if (!input.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showErrorInput(input);
        input.setAttribute("isValid", "false");
      } else {
        hideErrorInput(input);
        input.setAttribute("isValid", "true");
      }
    }

    if (input.getAttribute("data-type") === "phone") {
      if (!input.value.startsWith("+")) {
        input.value = "+" + input.value.replace(/\D/g, ""); // Remove non-digit characters except +
      }
      if (!validator.isMobilePhone(input.value, "any", { strictMode: true })) {
        showErrorInput(input);
        input.setAttribute("isValid", "false");
      } else {
        hideErrorInput(input);
        input.setAttribute("isValid", "true");
      }
    }
  }

  function showErrorInput(input) {
    input.style.borderColor = "red";
  }

  function hideErrorInput(input) {
    input.style.borderColor = "";
  }

  requiredItems.forEach((input) => {
    input.addEventListener("input", () => {
      checkInput(input);
      let isAllValid = Array.from(requiredItems).every((item) => {
        return item.getAttribute("isValid") === "true";
      });

      if (isAllValid && submit.getAttribute("wasClicked") === "true") {
        error.style.display = "none";
      } else if (!isAllValid && submit.getAttribute("wasClicked") === "false") {
        error.style.display = "none";
      } else {
        console.log("shok");
        error.style.display = "block";
      }
    });
  });
});
