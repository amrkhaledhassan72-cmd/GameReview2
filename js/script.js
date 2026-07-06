import { getGames, getGameDetails } from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
  getGames("mmorpg"); // تحميل الألعاب الافتراضية

  // التعامل مع الكاتيجوريز
  const categories = document.querySelectorAll(".nav-cat");
  categories.forEach((cat) => {
    cat.addEventListener("click", (e) => {
      e.preventDefault();
      categories.forEach(c => c.classList.remove("active"));
      cat.classList.add("active");
      getGames(cat.getAttribute("category"));
    });
  });

  // زر العودة من تفاصيل اللعبة
  const closeBtn = document.querySelector("#details .btn-close");
  closeBtn.addEventListener("click", () => {
    document.getElementById("details").classList.add("d-none");
    document.getElementById("data").classList.remove("d-none");
  });
});

// ================== Typing Effect ==================
const text = "Games Portal";
const typingElement = document.getElementById("typingText");
let index = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;

  if (!isDeleting) {
    typingElement.textContent = text.substring(0, index + 1);
    index++;
    if (index === text.length) setTimeout(() => (isDeleting = true), 1600);
  } else {
    typingElement.textContent = text.substring(0, index - 1);
    index--;
    if (index === 0) isDeleting = false;
  }

  const speed = isDeleting ? 60 : 110;
  setTimeout(typeEffect, speed);
}
typeEffect();

// ================== Search ==================
const searchInput = document.getElementById("gameSearch");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".game-card");

  cards.forEach((card) => {
    const title = card.querySelector(".game-card-title").textContent.toLowerCase();
    card.parentElement.style.display = title.includes(query) ? "block" : "none";
  });
});

// ================== Scroll Top ==================
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("show", window.scrollY > 300);
});
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ================== Sidebar Toggle ==================
const textToggle = document.getElementById("textToggle");
const sidebar = document.getElementById("sidebar");
textToggle.addEventListener("click", () => sidebar.classList.toggle("show-text"));
