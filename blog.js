document.addEventListener("DOMContentLoaded", () => {
  setBlog();
  const allBtn = document.querySelector(".filters_item-all");
  const filterBtns = document.querySelectorAll(".filters_item");
  const loadBtn = document.querySelector(".load-more");

  allBtn.addEventListener("click", () => {
    allBtn.classList.add("is--active");
    setBlog();
  });

  loadBtn?.addEventListener("click", () => {
    setTimeout(() => {
      setBlog();
    }, 200);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTimeout(() => {
        const activeFilters = document.querySelectorAll(".fs-cmsfilter_active");
        console.log(activeFilters);
        setBlog();
        if (activeFilters.length > 0) {
          allBtn.classList.remove("is--active");
        } else {
          allBtn.classList.add("is--active");
        }
      }, 200); // Delay of 200ms
    });
  });

  function setBlog() {
    const blogPosts = document.querySelectorAll(".u-blog-cell");

    blogPosts.forEach((post, index) => {
      // Скидаємо всі попередні класи
      post.classList.remove("is--span-2", "is--span-1");

      // Визначаємо позицію в циклі (0-9)
      const position = index % 10;

      if (position === 1 || position === 5) {
        // Для 2-ї та 6-ї позицій додаємо "is--span-2"
        post.classList.add("is--span-2");
      } else {
        // Для всіх інших додаємо "is--span-1"
        post.classList.add("is--span-1");
      }
    });
  }
});
