gsap.registerPlugin(ScrollTrigger);

// Crée une timeline synchronisée avec le scroll
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".Challenge-section", // la section entière
    start: "center 50%",           // quand elle atteint le centre de l’écran
    end: "+=100%",                 // durée du blocage (scroll "virtuel")
    scrub: true,                   // l’anim se lie au mouvement du scroll
    pin: true,                     // bloque la section pendant l’anim
    anticipatePin: 1
  }
});

// Étape 1 : zoom-in du slogan principal
tl.fromTo(".seconde-slogan",
  { scale: 0.8, opacity: 0, y: 40 },
  { scale: 1, opacity: 1, y: 0, ease: "power3.out", duration: 1 }
);

// Étape 2 : zoom-in du sous-slogan après
tl.fromTo(".under-slogan",
  { scale: 0.8, opacity: 0, y: 40 },
  { scale: 1, opacity: 1, y: 0, ease: "power3.out", duration: 1 },
  "+=0.3" // petit délai après le premier
);

let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".Solution-section", // la section entière
    start: "center 60%",       // quand elle est centrée
    end: "+=100%",
    scrub: true,
    pin: true,
    anticipatePin: 1
  }
});

// Étape 1 : zoom-in du slogan principal
tl2.fromTo(".third-slogan",
  { scale: 0.8, opacity: 0, y: 40 },
  { scale: 1, opacity: 1, y: 0, ease: "power3.out", duration: 1 }
);

// Étape 2 : zoom-in du sous-slogan après
tl2.fromTo(".under-sloganII",
  { scale: 0.8, opacity: 0, y: 40 },
  { scale: 1, opacity: 1, y: 0, ease: "power3.out", duration: 1 },
  "+=0.3"
);
document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".features-box");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Ajouter la classe visible uniquement quand on descend
        entry.target.classList.add("visible");
      } else {
        // Supprimer la classe visible quand on scrolle vers le haut
        entry.target.classList.remove("visible");
      }
    });
  }, { threshold: 0.5 }); // 50% de la box visible pour déclencher

  boxes.forEach(box => observer.observe(box));
});


