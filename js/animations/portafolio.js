export function portafolioAnimations() {

    // ==========================
    // Título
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

    gsap.from(".separador:first-of-type", {

        scrollTrigger: {
            trigger: ".separador:first-of-type",
            start: "top 80%"
        },

        opacity: 0,
        y: 60,
        duration: 1

    });

    // ==========================
    // Proyectos
    // ==========================

    gsap.utils.toArray(".proyecto").forEach((proyecto) => {

    gsap.from(proyecto, {

        scrollTrigger: {
            trigger: proyecto,
            start: "top 85%",
            once: true
        },

        opacity: 0,
        y: 80,
        scale: .92,
        duration: .8,
        ease: "back.out(1.4)"

    });

});

    // ==========================
    // Imágenes
    // ==========================

    gsap.from(".proyecto-img i", {

        scrollTrigger: {
            trigger: ".portfolio-grid",
            start: "top 75%"
        },

        scale: 1.15,
        opacity: 0,
        stagger: .12,
        duration: .9,
        ease: "power2.out"

    });

    // ==========================
    // Tecnologías
    // ==========================

    gsap.utils.toArray(".tecnologia").forEach((item) => {

    gsap.from(item, {

        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            once: true
        },

        opacity: 0,
        y: 50,
        duration: .7,
        ease: "back.out(1.5)"

    });

});

    // ==========================
    // CTA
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
    // Hover premium proyectos
    // ==========================

    document.querySelectorAll(".proyecto").forEach(card => {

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