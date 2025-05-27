// setting blogposts into grid
document.addEventListener("DOMContentLoaded", () => {
  setBlog();
  const allBtn = document.querySelector(".filters_item-all");
  const filterBtns = document.querySelectorAll(".filters_item");

  // click on allbutton
  allBtn.addEventListener("click", () => {
    allBtn.classList.add("is--active");
    setBlog();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTimeout(() => {
        const activeFilters = document.querySelectorAll(".fs-cmsfilter_active");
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
      // Reset classes first
      post.classList.remove("is--span-2", "is--span-1");

      // Calculate the position in the cycle (0-based index)
      const position = index % 6;

      if (position === 0 || position === 5) {
        // Add the "is--span-2" class for the 1st and 6th positions
        post.classList.add("is--span-2");
      } else {
        // Add the "is--span-1" class for all other positions
        post.classList.add("is--span-1");
      }
    });
  }
});

//books slider cell
var swiper = new Swiper(".swiper.is--books", {
  wrapperClass: "swiper-wrapper.is--books",
  slideClass: "swiper-slide.is--books",
  slidesPerView: "auto",
  spaceBetween: 12,
  grabCursor: true,
  scrollbar: {
    el: ".swiper-drag-wrapper",
    draggable: true,
    dragClass: "swiper-drag",
    snapOnRelease: true,
  },
  breakpoints: {
    // when window width is >= 640px
    768: {
      spaceBetween: 40,
    },
  },
});

//disable click on link if project is in progress
const projects = document.querySelectorAll(".u-blog-cell");
projects.forEach((project) => {
  const link = project.querySelector("a");
  const progress = project.querySelector(".in-progress");

  if (
    link &&
    progress &&
    !progress.classList.contains("w-condition-invisible")
  ) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  }
});
