export function heroAnimation(){

    gsap.from(".hero-title", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });


    gsap.from(".seccion-principal h1", {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2
    });

    console.log("HERO FUNCIONANDO");


    gsap.from(".seccion-principal p", {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.4
    });


    gsap.from(".botones_comenzar button", {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.6
    });

}

