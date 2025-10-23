let iconMobile = document.getElementById("icon-mobile");
let menu = document.getElementById('menu-mobile');

iconMobile.addEventListener("click",() => {
  menu.classList.add('show-menu');
});

menu.addEventListener("click",() => {
  menu.classList.remove('show-menu');
});

