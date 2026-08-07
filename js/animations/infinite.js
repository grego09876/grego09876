export function infiniteAnimations(){


    gsap.to(".seccion-secundaria img", {
        y: -12,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });


    gsap.to(".botones_comenzar button:first-child", {
        scale: 1.03,
        duration: 1.2,
        repeat: -1,
        yoyo: true
    });


    gsap.to(".logo img", {
        rotate: 3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });


    gsap.to(".boton-whatsapp", {
        scale: 1.1,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });




    if (document.querySelector(".btn-solicitar")) {

    gsap.to(".btn-solicitar", {

        scale: 1.03,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"

    });

}

}