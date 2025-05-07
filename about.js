// actual grid
document.addEventListener("DOMContentLoaded", () => {
  const projects = document.querySelector("#projects");
  const posts = projects.querySelectorAll(".u-blog-cell");
  posts[0].classList.add("is--span-2");
  posts[1].classList.add("is--span-1");
  posts[2].classList.add("is--span-1");
});

function initializeSwipers() {
  $(".projects_description").each(function (index) {
    const swiper = new Swiper($(this).find(".swiper")[0], {
      followFinger: true,
      freeMode: false,
      slideToClickedSlide: false,
      slidesPerView: "auto",
      rewind: false,
      mousewheel: {
        forceToAxis: true,
      },
      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      slideActiveClass: "is-active",
      slideDuplicateActiveClass: "is-active",
    });
  });
}

// Check screen width and initialize Swiper on screens 991px and above
if (window.matchMedia("(min-width: 991px)").matches) {
  initializeSwipers();
}

// Optionally, recheck on window resize
$(window).on("resize", function () {
  if (window.matchMedia("(min-width: 991px)").matches) {
    initializeSwipers();
  }
});
