export function filosofiaAnimations(){



    /* Título principal */

    gsap.from("main > h2",{

        y:50,
        opacity:0,
        duration:1,
        ease:"power3.out"

    });



    /* Misión, visión y valores */

    gsap.from(".separador",{

        scrollTrigger:{
            trigger:".separador",
            start:"top 80%",
            toggleActions:"play none none none"
        },

        y:80,
        opacity:0,
        duration:1,
        stagger:.25,
        ease:"power3.out"

    });



    /* Texto destacado */

    gsap.from(".destacado",{

        scrollTrigger:{
            trigger:".separador",
            start:"top 80%"
        },

        scale:0,
        opacity:0,
        duration:.6,
        stagger:.2,
        ease:"back.out(1.7)"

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



    /* Iconos */

    gsap.from(".targeta i",{

        scrollTrigger:{
            trigger:".targetas",
            start:"top 80%"
        },

        scale:0,
        rotation:180,
        duration:.7,
        stagger:.2,
        ease:"back.out(2)"

    });


}