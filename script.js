const jokeScreen = document.getElementById("jokeScreen");
const bouquetScreen = document.getElementById("bouquetScreen");
const whatBtn = document.getElementById("whatBtn");
const bouquet = document.getElementById("bouquet");
const letter = document.getElementById("letter");
const closeBtn = document.getElementById("closeBtn");

whatBtn.addEventListener("click", () => {
  jokeScreen.classList.add("hidden");
  bouquetScreen.classList.remove("hidden");
});

bouquet.addEventListener("click", () => {
  bouquetScreen.classList.add("hidden");
  letter.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  letter.classList.add("hidden");
  bouquetScreen.classList.remove("hidden");
});
