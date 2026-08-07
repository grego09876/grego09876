export function serviciosAnimations() {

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
    // Introducción
    // ==========================

    gsap.from(".separador:nth-child(2)", {

    scrollTrigger:{
        trigger: ".separador:nth-child(2)",
        start:"top 80%"
    },

    opacity:0,
    y:60,
    duration:1

    });


    // ==========================
    // Tarjetas de servicios
    // ==========================

    gsap.from(".servicios-grid .targeta", {

        scrollTrigger: {
            trigger: ".servicios-grid",
            start: "top 75%"
        },

        opacity: 0,
        y: 80,
        scale: .92,
        stagger: .18,
        duration: .9,
        ease: "back.out(1.6)"

    });


    // ==========================
    // Pasos
    // ==========================

    gsap.from(".paso-servicio", {

        scrollTrigger: {
            trigger: ".pasos-servicios",
            start: "top 75%"
        },

        opacity: 0,
        x: -70,
        stagger: .18,
        duration: .8,
        ease: "power3.out"

    });


    // ==========================
    // Tecnologías
    // ==========================

gsap.from(".tecnologia", {
    opacity: 0,
    y: 60,
    stagger: 0.2,
    duration: 0.8,
    ease: "power3.out",
    clearProps: "opacity,transform",
    scrollTrigger: {
        trigger: ".tecnologias-grid",
        start: "top 80%",
        once: true
    }
});


    // ==========================
    // FAQ
    // ==========================

    gsap.from(".faq-item", {

        scrollTrigger: {
            trigger: ".faqs",
            start: "top 80%"
        },

        opacity: 0,
        y: 40,
        stagger: .12,
        duration: .6

    });


    // ==========================
    // CTA Final
    // ==========================

    gsap.from(".cta-final", {

        scrollTrigger: {
            trigger: ".cta-final",
            start: "top 80%"
        },

        opacity: 0,
        scale: .95,
        duration: 1

    });



    // ==========================
    // Hover Premium 3D
    // ==========================

    document.querySelectorAll(".servicios-grid .targeta").forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateX = (y - rect.height / 2) / 18;
            const rotateY = (x - rect.width / 2) / 18;

            gsap.to(card, {

                rotateX: -rotateX,
                rotateY: rotateY,

                transformPerspective: 1000,

                duration: .25

            });

        });

        card.addEventListener("mouseleave", () => {

            gsap.to(card, {

                rotateX: 0,
                rotateY: 0,

                duration: .5,
                ease: "power3.out"

            });

        });

    });

}