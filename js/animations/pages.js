export function pageAnimations(){


/* Título principal */

gsap.from("main > h2", {

    y:60,
    opacity:0,
    duration:1,
    ease:"power3.out"

});



/* Banner de contacto */

gsap.from(".banner-contacto", {

    y:80,
    opacity:0,
    scale:.95,
    duration:1,
    delay:.2,
    ease:"power3.out"

});



/* Separadores */

gsap.utils.toArray(".separador").forEach((seccion)=>{


gsap.from(seccion,{

    scrollTrigger:{
        trigger:seccion,
        start:"top 85%",
        toggleActions:"play none none none"
    },

    y:60,
    opacity:0,
    duration:0.8,
    ease:"power3.out"

});


});



/* Tarjetas de información */

gsap.from(".info-contacto",{

    scrollTrigger:{
        trigger:".info-contacto-grid",
        start:"top 80%"
    },

    y:50,
    opacity:0,
    stagger:.2,
    duration:.8

});



/* FAQ */

gsap.from(".faq-item",{

    scrollTrigger:{
        trigger:".faqs",
        start:"top 80%"
    },

    x:-40,
    opacity:0,
    stagger:.15,
    duration:.7

});



/* Botones finales */

gsap.from(".cta-final button",{

    scrollTrigger:{
        trigger:".cta-final",
        start:"top 80%"
    },

    scale:.8,
    opacity:0,
    stagger:.2,
    duration:.8

});


}