const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
    } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }

});