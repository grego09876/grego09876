export function introAnimation(heroAnimation) {

    const tl = gsap.timeline({

        defaults: {
            ease: "power3.out"
        },

        onComplete: () => {

            document.querySelector("#loader").remove();

            if (heroAnimation) heroAnimation();

        }

    });

    const porcentaje = { value: 0 };

        gsap.to(porcentaje, {
            value: 100,
            duration: 3, // 3 segundos
            ease: "power1.inOut",

            onUpdate() {
                document.querySelector(".loader-percent").textContent =
                    Math.floor(porcentaje.value) + "%";
            }
        });

        gsap.to(".loader-progress", {
            width: "100%",
            duration: 3,
            ease: "power1.inOut"
        });

    tl.fromTo(".loader-logo",

        {
            scale: .4,
            opacity: 0,
            rotate: -15
        },

        {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: .8,
            ease: "back.out(1.8)"
        }

    )

    .from(".loader-title", {

        y: 25,
        opacity: 0,
        duration: .5

    }, "-=.3")

    .from(".loader-text", {

        y: 15,
        opacity: 0,
        duration: .5

    }, "-=.2")

    .to(".loader-progress", {

        width: "30%",
        duration: .3

    })

    .to(".loader-progress", {

        width: "85%",
        duration: .8

    })

    .to(".loader-progress", {

        width: "100%",
        duration: .25

    })

    .to(".loader-logo", {

        scale: 1.1,
        filter: "drop-shadow(0 0 25px #00d4ff)",
        duration: .2

    })

    .to(".loader-logo", {

        scale: 1,
        filter: "drop-shadow(0 0 0px transparent)",
        duration: .2

    })

    .to("#loader", {

        yPercent: -100,
        duration: 1,
        ease: "power4.inOut"

    });

    

}