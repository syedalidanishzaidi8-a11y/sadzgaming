
const searchInput = document.getElementById("gameSearch");
const searchButton = document.getElementById("searchButton");
const gameCards = document.querySelectorAll(".game-card");
const filterButtons = document.querySelectorAll(".filter");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function filterGames() {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    gameCards.forEach(function(card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesName = name.includes(searchText);
        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesName && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

searchButton.addEventListener("click", filterGames);

searchInput.addEventListener("input", filterGames);

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        filterGames();
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const message = document.getElementById("formMessage");

    if (!name) {
        message.textContent = "Please enter your name.";
        return;
    }

    message.textContent =
        "Thanks, " + name + "! This demo form is working, but messages are not sent to a server yet.";

    contactForm.reset();
});
