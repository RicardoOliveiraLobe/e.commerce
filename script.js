const track = document.getElementById("track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Largura do card + gap (aproximado) ou um valor fixo de scroll
const itemWidth = 300;

nextBtn.addEventListener("click", () => {
  track.scrollLeft += itemWidth;
});

prevBtn.addEventListener("click", () => {
  track.scrollLeft -= itemWidth;
});
