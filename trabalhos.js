 const menuBtn = document.getElementById('menu-btn');
 const mobileMenu = document.getElementById('mobile-menu');

 menuBtn.addEventListener('click', () => {
     mobileMenu.classList.remove('-translate-x-full');
 });

 function fecharMenu() {
     mobileMenu.classList.add('-translate-x-full');
 }