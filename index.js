const slides = document.querySelectorAll(".slide");
const previousButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let currentSlide = 0;

slides.forEach(function (slide,index){
    const dot = document.createElement("button");

    dot.type = "button";
    dot.classList.add("dot");
    dot.setAttribute("aria-label", 'Shfaq sliden $ {index +1}' );

    dot.addEventListener("click", function () {
        currentSlide = index;
        showSlide(currentSlide);
    });
    dotsContainer.append(dot);
});

const dots = dotsContainer.querySelectorAll(".dot");

function showSlide(index) {
    slides.forEach(function (slide, slideIndex) { 
        slide.classList.toggle("active", dotIndex === index);
    });
    dots.forEach(function (dot, dotIndex){
        dot.classList.toggle("active", dotIndex === index);
    });
    previousButton.addEventListener("click", function () {
        currentSlide--;

        if(currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        showSlide(currentSlide);
    });
    nextButton.addEventListener("click", function () {
        currentSlide++;

        if(currentSlide >= slides.length) {
            currentSlide = 0;
        }
        showSlide(currentSlide);
    });
    showSlide(currentSlide)}