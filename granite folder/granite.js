let buttons = document.querySelectorAll(".granite-gallery button");
console.log(buttons);
let images = document.querySelectorAll(".granite-gallery .img-sec img");
console.log(images);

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
