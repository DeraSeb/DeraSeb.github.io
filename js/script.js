const slides = [
    { img: "img/image4.jpg"},
    { img: "img/image3.jpg"},
    { img: "img/image2.jpg"},
    { img: "img/image1.jpg"},
    { img: "img/paris.jpg"},
    { img: "img/image5.jpg"}
];

let index = 0;

const slide = document.getElementById("slide");
const counter = document.getElementById("counter");
const dotsContainer = document.getElementById("dots");

function initDots() {
    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.onclick = () => showSlide(i);
        dotsContainer.appendChild(dot);
    });
}

function showSlide(i) {
    index = i;
    slide.src = slides[index].img;
    counter.textContent = `${index + 1} / ${slides.length}`;

    document.querySelectorAll(".dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === index);
    });
}

function next() {
    showSlide((index + 1) % slides.length);
}

function prev() {
    showSlide((index - 1 + slides.length) % slides.length);
}

initDots();
showSlide(index);
