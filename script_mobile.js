const hamburger = document.getElementById("hamburger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("menu-overlay");

// 햄버거 클릭 → 메뉴 열림/닫힘
hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    overlay.classList.toggle("active");
});

// 오버레이 클릭 → 모두 닫힘
overlay.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
});

// 메뉴 펼쳐짐 기능
document.querySelectorAll(".menu-title").forEach(title => {
    title.addEventListener("click", () => {
        title.classList.toggle("open");
    });
});