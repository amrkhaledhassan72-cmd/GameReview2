const API_KEY = "0e6a449ffdmsh3a6dc4b3a9460b2p118dd8jsnffbd299aa080";
const BASE_URL = "https://free-to-play-games-database.p.rapidapi.com/api";

const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": API_KEY,
    "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
  },
};

// ================= GET GAMES =================
export async function getGames(category = "mmorpg") {
  const loader = document.getElementById("loadingIndicator");
  const row = document.querySelector("#data .row");

  try {
    loader.style.display = "block";
    row.innerHTML = "";

    const response = await fetch(
      `${BASE_URL}/games?category=${category}`,
      options,
    );
    const games = await response.json();

    displayGames(games);
  } catch (error) {
    console.error("Games Error:", error);
  } finally {
    loader.style.display = "none";
  }
}

// ================= DISPLAY GAMES =================
function displayGames(games) {
  const row = document.querySelector("#data .row");
  row.innerHTML = "";

  games.forEach((game) => {
    row.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-3">
        <div class="card game-card d-flex flex-column" data-id="${game.id}">
          <img src="${game.thumbnail}" alt="${game.title}">
          <div class="game-card-body d-flex flex-column flex-grow-1">
            <h5 class="game-card-title">${game.title}</h5>
            <p class="game-card-text">${game.short_description}</p>
            <p class="game-card-info"><strong>Genre:</strong> ${game.genre}</p>
            <p class="game-card-info"><strong>Platform:</strong> ${game.platform}</p>

            <!-- الأزرار -->
            <div class="d-flex justify-content-between mt-auto">
              <a href="${game.game_url}" target="_blank" class="btn btn-download">
                Download
              </a>
              <a href="${game.game_url}" target="_blank" class="btn btn-review">
                Review
              </a>
            </div>

            <!-- أيقونات تحت Download -->
            <div class="social-icons mt-2 d-flex justify-content-center gap-2">
              <a href="#" title="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="#" title="Twitter"><i class="fab fa-twitter"></i></a>
              <a href="#" title="YouTube"><i class="fab fa-youtube"></i></a>
              <a href="#" title="Discord"><i class="fab fa-discord"></i></a>
            </div>

          </div>
        </div>
      </div>
    `;
  });
}


// ================= GET GAME DETAILS =================
export async function getGameDetails(id) {
  const detailsSection = document.getElementById("details");
  const gameList = document.getElementById("data");
  const content = document.querySelector(".details-content");

  try {
    const response = await fetch(`${BASE_URL}/game?id=${id}`, options);
    const game = await response.json();

    gameList.classList.add("d-none");
    detailsSection.classList.remove("d-none");

    content.innerHTML = `
      <div class="col-md-4">
        <img src="${game.thumbnail}" class="w-100 rounded">
      </div>
      <div class="col-md-8 text-white d-flex flex-column">
        <h3>${game.title}</h3>
        <p><strong>Genre:</strong> ${game.genre}</p>
        <p><strong>Platform:</strong> ${game.platform}</p>
        <p><strong>Status:</strong> ${game.status}</p>
        <p>${game.description}</p>

        <!-- زر Play Game متدرج الألوان -->
        <a href="${game.game_url}" target="_blank" class="btn btn-animated mt-auto text-center">
          Play Game
        </a>
      </div>
    `;
  } catch (error) {
    console.error("Details Error:", error);
  }
}

// ================search=================

const searchInput = document.getElementById("gameSearch");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".game-card");

  cards.forEach((card) => {
    const title = card
      .querySelector(".game-card-title")
      .textContent.toLowerCase();
    if (title.includes(query)) {
      card.parentElement.style.display = "block"; // show column
    } else {
      card.parentElement.style.display = "none"; // hide column
    }
  });
});

//  ==============Games Portal====================

const text = "Games Portal";
const typingElement = document.getElementById("typingText");

let index = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;

  if (!isDeleting) {
    typingElement.textContent = text.substring(0, index + 1);
    index++;

    if (index === text.length) {
      setTimeout(() => (isDeleting = true), 1600);
    }
  } else {
    typingElement.textContent = text.substring(0, index - 1);
    index--;

    if (index === 0) {
      isDeleting = false;
    }
  }

  const speed = isDeleting ? 60 : 110; // مسح أسرع شوية من الكتابة
  setTimeout(typeEffect, speed);
}

typeEffect();
typingElement.style.opacity = isDeleting ? "0.8" : "1";

// ==========================scrollTopBtn========================

const scrollTopBtn = document.getElementById("scrollTopBtn");

// إظهار الزر عند النزول
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

// الطلوع لفوق بنعومة
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ================toggole navbar ===============
const textToggle = document.getElementById("textToggle");
const sidebar = document.getElementById("sidebar");

textToggle.addEventListener("click", () => {
  sidebar.classList.toggle("show-text");
});

