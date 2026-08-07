import { heroAnimation } from "./animations/hero.js";
import { infiniteAnimations } from "./animations/infinite.js";
import { scrollAnimations } from "./animations/scroll.js";
import { premiumEffects } from "./animations/premium.js";
import { nosotrosAnimations } from "./animations/nosotros.js";
import { preciosAnimations } from "./animations/precios.js";
import { serviciosAnimations } from "./animations/servicios.js";
import { filosofiaAnimations } from "./animations/filosofia.js";
import { portafolioAnimations } from "./animations/portafolio.js";
import { contactoAnimations } from "./animations/contacto.js";
import { introAnimation } from "./animations/intro.js";

gsap.registerPlugin(
    ScrollTrigger,
    Flip,
    TextPlugin,
    ScrollToPlugin,
    Observer,
    MotionPathPlugin
);



window.addEventListener("DOMContentLoaded", () => {

    // Se ejecuta en TODAS las páginas
    premiumEffects();

    // Inicio
    if (document.querySelector(".hero-title")) {
        introAnimation(heroAnimation);
        infiniteAnimations();
        scrollAnimations();
    }

    // Nosotros
    if (document.body.classList.contains("filosofia")) {
        filosofiaAnimations();
    }

    if (document.body.classList.contains("nosotros")) {
        nosotrosAnimations();
    }

    // Servicios
    if (document.body.classList.contains("servicios")) {
        serviciosAnimations();
    }

    // Precios
    if (document.body.classList.contains("precios")) {
        preciosAnimations();
    }

    // Portafolio
    if (document.body.classList.contains("portafolio")) {
        portafolioAnimations();
    }

    // Contacto
    if (document.body.classList.contains("contacto")) {
        contactoAnimations();
    }


});