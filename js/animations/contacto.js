export function contactoAnimations() {


    // ==========================
    // Título principal
    // ==========================

    gsap.from("main > h2", {

        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"

    });



    // ==========================
    // Banner principal
    // ==========================

    gsap.from(".banner-contacto", {

        y: 80,
        opacity: 0,
        scale: .95,
        duration: 1,
        ease: "back.out(1.4)"

    });



    // ==========================
    // Separadores generales
    // ==========================

gsap.utils.toArray(".separador").forEach((seccion) => {

    gsap.fromTo(seccion,
        {
            opacity:0,
            y:40
        },
        {
            opacity:1,
            y:0,
            duration:.8,
            ease:"power3.out",

            scrollTrigger:{
                trigger:seccion,
                start:"top 85%",
                once:true
            }
        }
    );

});


    // ==========================
    // Formulario
    // ==========================

    gsap.from(".form-grupo", {

        scrollTrigger: {

            trigger: ".formulario-contacto",
            start: "top 75%"

        },

        opacity: 0,
        y: 35,
        stagger: .12,
        duration: .6,
        ease: "power2.out"

    });



    // ==========================
    // Botón formulario
    // ==========================

    gsap.from(".form-btn", {

        scrollTrigger: {

            trigger: ".formulario-contacto",
            start: "top 85%"

        },

        opacity: 0,
        scale: .8,
        duration: .7,
        ease: "back.out(2)"

    });



    // ==========================
    // Información contacto
    // ==========================

    gsap.utils.toArray(".info-contacto").forEach((card) => {

    gsap.from(card, {

        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true
        },

        opacity: 0,
        y: 70,
        scale: .92,
        duration: .8,
        ease: "back.out(1.5)"

    });

});



    // ==========================
    // Tabla horario
    // ==========================

    gsap.from(".horario-tabla", {

        scrollTrigger: {

            trigger: ".horario-tabla",
            start: "top 80%"

        },

        opacity: 0,
        y: 60,
        duration: 1

    });



    // ==========================
    // Filas tabla
    // ==========================

    gsap.from("tbody tr", {

        scrollTrigger: {

            trigger: ".horario-tabla",
            start: "top 75%"

        },

        opacity: 0,
        x: -40,
        stagger: .1,
        duration: .5

    });



    // ==========================
    // Redes sociales
    // ==========================

    gsap.utils.toArray(".redes-sociales a").forEach((icono) => {

    gsap.from(icono, {

        scrollTrigger: {
            trigger: icono,
            start: "top 90%",
            once: true
        },

        opacity: 0,
        scale: 0,
        duration: .7,
        ease: "back.out(2)"

    });

});



    // ==========================
    // Preguntas frecuentes
    // ==========================

    gsap.from(".faq-item", {

        scrollTrigger: {

            trigger: ".faqs",
            start: "top 80%"

        },

        opacity: 0,
        x: 60,
        stagger: .12,
        duration: .7,
        ease: "power3.out"

    });



    // ==========================
    // CTA Final
    // ==========================

gsap.fromTo(".cta-final",

    {
        opacity: 0,
        y: 60,
        scale: .95
    },

    {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "back.out(1.4)",

        scrollTrigger: {
            trigger: ".cta-final",
            start: "top 85%",
            once: true
        }

    }

);

    // ==========================
    // Botón WhatsApp flotante
    // ==========================

    gsap.to(".boton-whatsapp", {

    y: -10,
    repeat: -1,
    yoyo: true,
    duration: 1.5,
    delay: 1,
    ease: "sine.inOut"

});


    // ==========================
    // Hover tarjetas contacto
    // ==========================

    document.querySelectorAll(".info-contacto").forEach(card=>{


        card.addEventListener("mouseenter",()=>{

            gsap.to(card,{

                y:-10,
                scale:1.03,
                duration:.3,
                ease:"power2.out"

            });

        });


        card.addEventListener("mouseleave",()=>{

            gsap.to(card,{

                y:0,
                scale:1,
                duration:.4,
                ease:"power2.out"

            });

        });


    });


}