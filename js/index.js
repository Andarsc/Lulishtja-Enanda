const slides = document.querySelectorAll(".slide");
const previousButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let currentSlide = 0;

slides.forEach(function (slide,index){
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.add("dot");
    dot.setAttribute("aria-label", `Shfaq sliden ${index +1}`);
    dot.addEventListener("click", function () {
        currentSlide = index;
        showSlide();
    });
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dot");
function showSlide() {
    for (let i = 0; i < slides.length; i++) {
        if (i === currentSlide) {
            slides[i].classList.add('active');
            dots[i].classList.add('active');
            dots[i].setAttribute('aria-pressed', 'true');
        } else {
            slides[i].classList.remove('active');
            dots[i].classList.remove('active');
            dots[i].setAttribute('aria-pressed', 'false');
        }
    }
}
    previousButton.addEventListener("click", function () {
        currentSlide--;
        if(currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        showSlide();
    });
    nextButton.addEventListener("click", function () {
        currentSlide++;
        if(currentSlide == slides.length) {
            currentSlide = 0;
        }
        showSlide();
    });
    showSlide();