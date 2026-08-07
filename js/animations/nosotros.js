

export function nosotrosAnimations(){

    ScrollTrigger.refresh();

/* Título principal */

gsap.from("main > h2",{

    y:50,
    opacity:0,
    duration:1,
    ease:"power3.out"

});



/* Primera sección */

gsap.from(".seccion-principal",{

    scrollTrigger:{
        trigger:".seccion-principal",
        start:"top 80%"
    },

    x:-80,
    opacity:0,
    duration:1,
    ease:"power3.out"

});



gsap.from(".img-nosotros",{

    scrollTrigger:{
        trigger:".img-nosotros",
        start:"top 80%"
    },

    x:80,
    opacity:0,
    scale:.9,
    duration:1,
    ease:"power3.out"

});



/* Tarjetas de valores */

gsap.fromTo(".targeta",

{
    y:80,
    opacity:0,
    scale:.9
},

{
    scrollTrigger:{
        trigger:".targetas",
        start:"top 80%",
        toggleActions:"play none none none"
    },

    y:0,
    opacity:1,
    scale:1,

    duration:.8,
    stagger:.2,
    ease:"back.out(1.5)"

});

}