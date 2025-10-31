// change color navbar scroll

window.addEventListener("scroll", () => {
  document
    .querySelector("nav")
    .classList.toggle("window-scroll", window.scrollY > 0);
});

// show/hide answer

const faq = document.querySelectorAll(".box");

faq.forEach((box) => {
  box.addEventListener("click", () => {
    box.classList.toggle("open");

    const icon = box.querySelector(".faq-plus i");

    if (icon.className === "fas fa-plus") {
      icon.className = "fas fa-minus";
    } else {
      icon.className = "fas fa-plus";
    }
  });
});



// hide/show navbar menu

const menu = document.querySelector('.nav__menu')
const openMenu = document.querySelector('#open-menu')
const closeMenu = document.querySelector('#close-menu')

openMenu.addEventListener('click' , () => {
   menu.style.display = 'block'
   closeMenu.style.display = 'block'
   openMenu.style.display = 'none'
})

const closeNav = () => {
  menu.style.display = 'none'
  closeMenu.style.display = 'none'
  openMenu.style.display = 'block'
}

closeMenu.addEventListener('click' , closeNav)