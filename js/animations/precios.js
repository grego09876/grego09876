export function preciosAnimations() {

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
    // Planes
    // ==========================

    gsap.from(".plan", {

        scrollTrigger: {
            trigger: ".planes-grid",
            start: "top 75%"
        },

        opacity: 0,
        y: 80,
        scale: .92,
        stagger: .18,
        duration: .9,
        ease: "back.out(1.5)"

    });

    // ==========================
    // Tabla comparativa
    // ==========================

    gsap.from(".tabla-responsive", {

        scrollTrigger: {
            trigger: ".tabla-responsive",
            start: "top 80%"
        },

        opacity: 0,
        y: 80,
        duration: 1

    });

    // ==========================
    // Servicios adicionales
    // ==========================

    gsap.from(".servicios-grid .targeta", {

        scrollTrigger: {
            trigger: ".servicios-grid",
            start: "top 75%"
        },

        opacity: 0,
        y: 60,
        stagger: .15,
        duration: .8,
        ease: "back.out(1.4)"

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
    // Hover Premium Planes
    // ==========================

    document.querySelectorAll(".plan").forEach(card => {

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