const exploreBtn = document.getElementById("exploreBtn");

const pages = [
  "ps2.html",
  "ps3.html",
  "psp.html",
  "xbox.html"
];

exploreBtn.addEventListener("click", () => {

  // RANDOM PAGE
  const randomPage =
    pages[Math.floor(Math.random() * pages.length)];

  // REDIRECT
  window.location.href = randomPage;

});


// NAVBAR HOVER EFFECT
const navLinks = document.querySelectorAll(".nav-right a");

navLinks.forEach(link => {

  link.addEventListener("mouseenter", () => {
    link.style.boxShadow = "0 0 15px #5da9ff";
  });

  link.addEventListener("mouseleave", () => {
    link.style.boxShadow = "none";
  });

});


// GAME CARD GLOW EFFECT
const cards = document.querySelectorAll(".game-card");

cards.forEach(card => {

  card.addEventListener("mousemove", () => {

    card.style.boxShadow =
      "0 0 25px rgba(93, 169, 255, 0.35)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.boxShadow = "none";

  });

});


// RANDOM TITLE EFFECT
const heroTitle = document.querySelector(".hero h2");

const titles = [
  "What's up",
  "Alpas Intelligence",
  "Golden Era",
  "Dos's Vault"
];

let current = 0;

setInterval(() => {

  current++;

  if(current >= titles.length){
    current = 0;
  }

  heroTitle.style.opacity = "0";

  setTimeout(() => {

    heroTitle.textContent = titles[current];
    heroTitle.style.opacity = "1";

  }, 300);

}, 4000);


heroTitle.style.transition = "0.3s";