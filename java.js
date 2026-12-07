let navbar = document.getElementById("totalnav");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const slider = document.querySelector(".slider");
const cards = document.querySelectorAll(".card");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let currentIndex = 0;
let cardsToShow = 4;

function createSlider(sliderClass, prevClass, nextClass) {

    const slider = document.querySelector(sliderClass);
    const cards = slider.querySelectorAll(".card");
    const prev = document.querySelector(prevClass);
    const next = document.querySelector(nextClass);

    let currentIndex = 0;
    let cardsToShow = 4;

    function updateCardsToShow() {
        if (window.innerWidth <= 576) {
            cardsToShow = 1;
        } else if (window.innerWidth <= 992) {
            cardsToShow = 2;
        } else {
            cardsToShow = 4;
        }
    }

    function slide() {
        const cardWidth = cards[0].offsetWidth + 20;
        slider.style.transform =
            `translateX(-${currentIndex * cardWidth}px)`;
    }

    next.addEventListener("click", () => {
        if (currentIndex < cards.length - cardsToShow) {
            currentIndex++;
            slide();
        }
    });

    prev.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            slide();
        }
    });

    window.addEventListener("resize", () => {
        updateCardsToShow();
        slide();
    });

    updateCardsToShow();
}

// Slider 1
createSlider(".slider1", ".prev1", ".next1");

// Slider 2
createSlider(".slider2", ".prev2", ".next2");

// Slider 3
createSlider(".slider3", ".prev3", ".next3");

// Slider 4
createSlider(".slider4", ".prev4", ".next4");