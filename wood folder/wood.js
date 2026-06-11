let buttons = document.querySelectorAll(".wood-gallery button");
let images = document.querySelectorAll(".img-sec img");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let filter = button.getAttribute("data-filter");
    images.forEach((img) => {
      if (filter === "all") {
        img.style.display = "block";
      } else if (img.classList.contains(filter)) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});
