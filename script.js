


// MENU MOBILE
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", ()=>{
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

// HEADER SCROLL - IntersectionObserver
const header = document.getElementById("header");
const sentinel = document.createElement("div");
document.body.prepend(sentinel);

const observer = new IntersectionObserver(([entry])=>{
    header.classList.toggle("shrink", !entry.isIntersecting);
});
observer.observe(sentinel);

// CARROSSEL
document.querySelectorAll(".carousel").forEach(carousel => {
    const track = carousel.querySelector(".carousel-track");
    const btnLeft = carousel.querySelector(".arrow.left");
    const btnRight = carousel.querySelector(".arrow.right");

    const scrollAmount = 270; // largura do card + gap

    btnLeft.addEventListener("click", () => {
        track.scrollBy({
            left: -scrollAmount,
            behavior: "smooth"
        });
    });

    btnRight.addEventListener("click", () => {
        track.scrollBy({
            left: scrollAmount,
            behavior: "smooth"
        });
    });
});



// MENU HAMBURGER
hamburger.addEventListener("click", () => {
    menu.classList.toggle("open");
    menu.style.display = menu.classList.contains("open") ? "flex" : "none";
});

// DROPDOWN NO MOBILE
document.querySelectorAll("nav > ul > li").forEach(item => {
    item.addEventListener("click", (e) => {
        if (window.innerWidth <= 900 && item.querySelector(".dropdown")) {
            e.preventDefault();
            item.classList.toggle("active");
        }
    });
});

//Carrossel imagens
const bannerTrack = document.querySelector(".carousel-banner-track");

bannerTrack.addEventListener("mouseenter", () => {
    bannerTrack.style.animationPlayState = "paused";
});

bannerTrack.addEventListener("mouseleave", () => {
    bannerTrack.style.animationPlayState = "running";
});
