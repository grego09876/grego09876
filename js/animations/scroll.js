export function scrollAnimations(){


gsap.from(".targeta", {

    scrollTrigger:{
        trigger:".separador",
        start:"top 80%",
        toggleActions:"play none none none"
    },

    opacity:0,
    y:80,
    duration:1,
    stagger:0.2

});



gsap.from(".paso", {

    scrollTrigger:{
        trigger:".trabajamos",
        start:"top 80%",
        toggleActions:"play none none none"
    },

    opacity:0,
    y:80,
    duration:1,
    stagger:0.2

});



gsap.from(".targeta-test", {

    scrollTrigger:{
        trigger:".testimonios",
        start:"top 80%",
        toggleActions:"play none none none"
    },

    opacity:0,
    scale:0.8,
    duration:0.8,
    stagger:0.2

});


}