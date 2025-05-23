document.addEventListener("DOMContentLoaded", () => {
  const barriers = document.querySelector("#barr");
  const sports = document.querySelector("#sport");
  const parks = document.querySelector("#parks");
  const educations = document.querySelector("#edu");
  const cultures = document.querySelector("#cult");
  const tranformations = document.querySelector("#transf");

  function pickRandomImage(list) {
    const images = list.querySelectorAll("img");
    images.forEach((img) => {
      img.style.display = "none";
    });
    const randomIndex = Math.floor(Math.random() * images.length);
    images[randomIndex].style.display = "block";
  }
  pickRandomImage(barriers);
  pickRandomImage(sports);
  pickRandomImage(parks);
  pickRandomImage(educations);
  pickRandomImage(cultures);
  pickRandomImage(tranformations);
});

// actual grid
document.addEventListener("DOMContentLoaded", () => {
  const actual = document.querySelector(".actual_container");
  const posts = actual.querySelectorAll(".u-blog-cell");
  posts[0].classList.add("is--span-2");
  posts[1].classList.add("is--span-1");
});

// setting blogposts into grid
document.addEventListener("DOMContentLoaded", () => {
  setBlog();

  function setBlog() {
    const blogWrp = document.querySelector("#blog-hero");
    const blogPosts = blogWrp.querySelectorAll(".u-blog-cell");

    blogPosts.forEach((post, index) => {
      // Reset classes first
      post.classList.remove("is--span-2", "is--span-1");

      // Calculate the position in the cycle (0-based index)
      const position = index % 4;

      if (position === 0 || position === 3) {
        // Add the "is--span-2" class for the 1st and 3th positions
        post.classList.add("is--span-1");
      } else {
        // Add the "is--span-1" class for all other positions
        post.classList.add("is--span-2");
      }
    });
  }
});
