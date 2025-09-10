 const menuBtn = document.getElementById('menu-btn');
 const mobileMenu = document.getElementById('mobile-menu');

 menuBtn.addEventListener('click', () => {
     mobileMenu.classList.remove('-translate-x-full');
 });

 function fecharMenu() {
     mobileMenu.classList.add('-translate-x-full');
 }


 const frases = ["Design gráfico", "Front-end", "Soluções tecnológicas"];
 const destino = document.getElementById("typewrite");
 let fraseIndex = 0;
 let charIndex = 0;
 let apagando = false;

 function digitar() {
     const fraseAtual = frases[fraseIndex];

     if (!apagando) {
         destino.textContent = fraseAtual.substring(0, charIndex + 1);
         charIndex++;
         if (charIndex === fraseAtual.length) {
             apagando = true;
             setTimeout(digitar, 1500); // pausa antes de apagar
             return;
         }
     } else {
         destino.textContent = fraseAtual.substring(0, charIndex - 1);
         charIndex--;
         if (charIndex === 0) {
             apagando = false;
             fraseIndex = (fraseIndex + 1) % frases.length;
         }
     }

     setTimeout(digitar, apagando ? 50 : 100); // velocidade de apagar/escrever
 }

 digitar();




 const imagens = [

     "https://1.bp.blogspot.com/--19WfPv6I4E/V39IqQ0p5oI/AAAAAAAACGg/tpOE182TJIgV9wgVsSiGzFcJDs1dbZDBQCLcB/s1920/dna.jpg",
     "https://bellmatec.de/wp-content/uploads/barrierefreie-softwareentwicklung-1024x574.png",

     "https://img.freepik.com/premium-photo/programming-code-laptop-mobile-apps-laptops-technology-used-write-software-mobile-application-code-programming-graphic-interface39s-responsive-layout-ai-generated_497837-20232.jpg"

 ];

 let index = 0;
 const slide1 = document.getElementById("slide1");
 const slide2 = document.getElementById("slide2");

 slide1.src = imagens[0];
 slide2.style.transform = "translateX(100%)";

 function trocarImagem() {
     const novaImagem = imagens[(index + 1) % imagens.length];
     slide2.src = novaImagem;

     // animação de rolagem
     slide1.style.transform = "translateX(-100%)";
     slide2.style.transform = "translateX(0)";

     // troca os papéis após a transição
     setTimeout(() => {
         slide1.src = novaImagem;
         slide1.style.transform = "translateX(0)";
         slide2.style.transform = "translateX(100%)";
         index = (index + 1) % imagens.length;
     }, 1000);
 }

 setInterval(trocarImagem, 9000);