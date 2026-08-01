const searchInput = document.getElementById("searchInput");
const herbCards = document.querySelectorAll(".herb-card");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase().trim();

    herbCards.forEach((card) => {
      const name = card.getAttribute("data-name").toLowerCase();
      const isMatch = name.includes(keyword);
      card.style.display = isMatch ? "block" : "none";
    });
  });
}