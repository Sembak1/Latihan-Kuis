const wrapper = document.getElementById("wadahTestimonial");
const prevBtn = document.querySelector(".prev-tombol");
const nextBtn = document.querySelector(".next-tombol");

let scrollAmount = 0;
const cardWidth = 270;
const totalCards = wrapper.children.length;
const maxScroll = (totalCards - 1) * cardWidth;

function updateScroll() {
  const containerWidth = document.querySelector(".kontainer-testimonial").offsetWidth;
  const offset = (containerWidth - cardWidth) / 2;
  wrapper.style.transform = `translateX(${offset - scrollAmount}px)`;
}

nextBtn.addEventListener("click", () => {
  if (scrollAmount < maxScroll) scrollAmount += cardWidth;
  else scrollAmount = 0;
  updateScroll();
});

prevBtn.addEventListener("click", () => {
  if (scrollAmount > 0) scrollAmount -= cardWidth;
  else scrollAmount = maxScroll;
  updateScroll();
});
