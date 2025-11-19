
let slideIndex = 0;
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");

showSlide(slideIndex);

function showSlide(n) {
    if (n >= slides.length) { slideIndex = 0; }
    if (n < 0) { slideIndex = slides.length - 1; }   
    slides.forEach(slide => slide.style.display = "none");  
    dots.forEach(dot => dot.classList.remove("active"));   
    slides[slideIndex].style.display = "block";
    dots[slideIndex].classList.add("active");
}
function currentSlide(n) {
    slideIndex = n - 1; 
    showSlide(slideIndex);
}
function autoSlide() {
    slideIndex++;
    showSlide(slideIndex);
}
setInterval(autoSlide, 3000);
