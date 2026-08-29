/* =====================================================
   DUTCH CORNER
   SCRIPT
===================================================== */


gsap.registerPlugin(ScrollTrigger);


/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursor = document.querySelector(".cursor");


if (cursor) {

    window.addEventListener("mousemove", (event) => {

        gsap.to(cursor, {

            x: event.clientX,
            y: event.clientY,

            duration: 0.25,

            ease: "power2.out"

        });

    });


    const interactiveElements =
        document.querySelectorAll("a, button");


    interactiveElements.forEach((element) => {

        element.addEventListener(
            "mouseenter",
            () => {

                gsap.to(cursor, {

                    width: 34,
                    height: 34,

                    duration: 0.25

                });

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                gsap.to(cursor, {

                    width: 11,
                    height: 11,

                    duration: 0.25

                });

            }
        );

    });

}


/* =====================================================
   HERO INTRO
===================================================== */

const heroIntro =
    gsap.timeline({

        defaults: {

            ease: "power3.out"

        }

    });


heroIntro

    .from(".nav", {

        y: -35,

        opacity: 0,

        duration: 0.7

    })


    .from(".eyebrow", {

        y: 25,

        opacity: 0,

        duration: 0.5

    }, "-=0.3")


    .from(".hero-title span", {

        y: 80,

        opacity: 0,

        duration: 0.9,

        stagger: 0.08

    }, "-=0.2")


    .from(".hero-description", {

        y: 25,

        opacity: 0,

        duration: 0.5

    }, "-=0.5")


    .from(".hero-button", {

        y: 20,

        opacity: 0,

        duration: 0.5

    }, "-=0.3")


    .from(".hero-dessert", {

        scale: 0.65,

        rotation: -8,

        opacity: 0,

        duration: 1.1,

        ease: "back.out(1.4)"

    }, "-=0.7")


    .from(".floating-item", {

        scale: 0,

        opacity: 0,

        duration: 0.5,

        stagger: 0.1,

        ease: "back.out(2)"

    }, "-=0.6")


    .from(".scribble", {

        scale: 0.6,

        opacity: 0,

        duration: 0.4,

        stagger: 0.1

    }, "-=0.4");


/* =====================================================
   FLOATING DESSERT
===================================================== */

gsap.to(".hero-dessert", {

    y: -15,

    duration: 2.8,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});


/* =====================================================
   FLOATING INGREDIENTS
===================================================== */

gsap.to(".floating-cookie", {

    y: -13,

    rotation: 25,

    duration: 2.1,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});


gsap.to(".floating-strawberry", {

    y: 15,

    rotation: -23,

    duration: 2.6,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});





/* =====================================================
   SCROLL INDICATOR
===================================================== */

gsap.to(".scroll-line", {

    scaleY: 0.3,

    duration: 0.8,

    repeat: -1,

    yoyo: true,

    ease: "power2.inOut"

});


/* =====================================================
   HERO SCROLL EXPERIENCE
===================================================== */

const heroScroll =
    gsap.timeline({

        scrollTrigger: {

            trigger: ".hero",

            start: "top top",

            end: "bottom top",

            scrub: 1,

            pin: false

        }

    });


heroScroll

    /* Dessert moves forward */

    .to(".hero-dessert", {

        x: "-8vw",

        y: "12vh",

        rotation: 8,

        scale: 0.85,

        ease: "none"

    }, 0)


    /* Main text leaves */

    .to(".hero-content", {

        y: -120,

        opacity: 0.15,

        ease: "none"

    }, 0)


    /* Cookie flies upward */

    .to(".floating-cookie", {

        y: "-25vh",

        x: "-10vw",

        rotation: 80,

        ease: "none"

    }, 0)


    /* Strawberry drops */

    .to(".floating-strawberry", {

        y: "20vh",

        rotation: 60,

        ease: "none"

    }, 0)


    /* Chocolate piece moves sideways */



/* =====================================================
   HERO ORBS PARALLAX
===================================================== */

gsap.to(".hero-orb-one", {

    y: -120,

    x: -80,

    ease: "none",

    scrollTrigger: {

        trigger: ".hero",

        start: "top top",

        end: "bottom top",

        scrub: 1.5

    }

});


gsap.to(".hero-orb-two", {

    y: 100,

    ease: "none",

    scrollTrigger: {

        trigger: ".hero",

        start: "top top",

        end: "bottom top",

        scrub: 2

    }

});


/* =====================================================
   CHOCOLATE TRANSITION
===================================================== */

const chocolateTimeline =
    gsap.timeline({

        scrollTrigger: {

            trigger:
                ".chocolate-transition",

            start: "top bottom",

            end: "bottom top",

            scrub: 1

        }

    });


chocolateTimeline

    .from(".chocolate-blob", {

        scale: 0.35,

        opacity: 0.3,

        ease: "none"

    })


    .from(".transition-cookie", {

        y: 120,

        rotation: -25,

        opacity: 0,

        ease: "none"

    }, 0)


    .from(".transition-copy", {

        y: 80,

        opacity: 0,

        ease: "none"

    }, 0);


/* =====================================================
   MAGNETIC BUTTON
===================================================== */

const magneticButtons =
    document.querySelectorAll(".magnetic");


magneticButtons.forEach((button) => {

    button.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                button.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left -
                rect.width / 2;


            const y =
                event.clientY -
                rect.top -
                rect.height / 2;


            gsap.to(button, {

                x: x * 0.15,

                y: y * 0.15,

                duration: 0.3,

                ease: "power2.out"

            });

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            gsap.to(button, {

                x: 0,

                y: 0,

                duration: 0.5,

                ease: "elastic.out(1, 0.4)"

            });

        }
    );

});


/* =====================================================
   MOBILE TOUCH FEEDBACK
===================================================== */

document
    .querySelectorAll("a, button")
    .forEach((element) => {

        element.addEventListener(
            "touchstart",
            () => {

                gsap.to(element, {

                    scale: 0.96,

                    duration: 0.12

                });

            },
            {
                passive: true
            }
        );


        element.addEventListener(
            "touchend",
            () => {

                gsap.to(element, {

                    scale: 1,

                    duration: 0.25,

                    ease: "back.out(2)"

                });

            }
        );

    });


/* =====================================================
   MOBILE PERFORMANCE
===================================================== */

ScrollTrigger.config({

    ignoreMobileResize: true

});

/* =====================================================
   CRAVING SELECTOR
===================================================== */


/* -----------------------------------------
   PRODUCT DATA
------------------------------------------ */

const desserts = {

    cookie: {

        name: "VIRAL COOKIE",

        image: "assets/Cookie.png",

        description:
            "Warm, gooey and loaded with chocolate. The kind of cookie that disappears before you know it.",

        tag:
            "WARM · GOOEY · CHOCOLATE"

    },


    waffle: {

        name: "LOTUS WAFFLE",

        image: "assets/waffle.png",

        description:
            "Crispy golden waffles layered with creamy sweetness and your favourite toppings.",

        tag:
            "CRISPY · CREAMY · INDULGENT"

    },


    cheesecake: {

        name: "LOTUS CHEESECAKE",

        image: "assets/cheesecake.png",

        description:
            "Silky cheesecake, buttery biscuit crumbs and a little more sweetness than necessary.",

        tag:
            "CREAMY · SOFT · LOTUS"

    },


    shake: {

        name: "Chocolate Croissant",

        image: "assets/croisant.png",

        description:
            "Warm chocolate melting when opened up perfect for sweet tooth",

        tag:
            "WARM · MELT · CHOCOLATE"

    }

};


/* -----------------------------------------
   ELEMENTS
------------------------------------------ */

const cravingImage =
    document.querySelector("#craving-image");

const cravingName =
    document.querySelector("#craving-name");

const cravingDescription =
    document.querySelector("#craving-description");

const cravingTag =
    document.querySelector("#craving-tag");

const cravingTabs =
    document.querySelectorAll(".craving-tab");

const productNumber =
    document.querySelector(".product-number");

const progressBar =
    document.querySelector(".progress-line span");


/* -----------------------------------------
   ORDER
------------------------------------------ */

const dessertOrder = [

    "cookie",
    "waffle",
    "cheesecake",
    "shake"

];


let currentDessert = 0;


/* -----------------------------------------
   CHANGE DESSERT
------------------------------------------ */

function changeDessert(index) {

    currentDessert =
        (index + dessertOrder.length)
        % dessertOrder.length;


    const key =
        dessertOrder[currentDessert];

    const dessert =
        desserts[key];


    /* -------------------------------------
       OUT ANIMATION
    -------------------------------------- */

    const exitTimeline =
        gsap.timeline();


    exitTimeline

        .to(cravingImage, {

            scale: 0.75,

            rotation:
                currentDessert % 2 === 0
                    ? -12
                    : 12,

            x:
                currentDessert % 2 === 0
                    ? -80
                    : 80,

            opacity: 0,

            duration: 0.3,

            ease: "power2.in"

        })


        .to(
            [
                cravingName,
                cravingDescription,
                cravingTag
            ],
            {

                y: 15,

                opacity: 0,

                duration: 0.2

            },

            "<"
        );


    /* -------------------------------------
       CHANGE CONTENT
    -------------------------------------- */

    exitTimeline.call(() => {

        cravingImage.src =
            dessert.image;

        cravingImage.alt =
            dessert.name;

        cravingName.textContent =
            dessert.name;

        cravingDescription.textContent =
            dessert.description;

        cravingTag.textContent =
            dessert.tag;


        productNumber.textContent =
            `0${currentDessert + 1} / 04`;


        progressBar.style.width =
            `${((currentDessert + 1) / 4) * 100}%`;


        /* active tab */

        cravingTabs.forEach((tab) => {

            tab.classList.toggle(

                "active",

                tab.dataset.dessert === key

            );

        });

    });


    /* -------------------------------------
       ENTER ANIMATION
    -------------------------------------- */

    exitTimeline

        .set(cravingImage, {

            x:
                currentDessert % 2 === 0
                    ? 100
                    : -100,

            rotation:
                currentDessert % 2 === 0
                    ? 12
                    : -12

        })


        .to(cravingImage, {

            x: 0,

            scale: 1,

            rotation: 0,

            opacity: 1,

            duration: 0.65,

            ease: "back.out(1.5)"

        })


        .to(
            [
                cravingName,
                cravingDescription,
                cravingTag
            ],
            {

                y: 0,

                opacity: 1,

                duration: 0.45,

                stagger: 0.06,

                ease: "power2.out"

            },

            "-=0.4"
        );


    /* -------------------------------------
       CRUMBS
    -------------------------------------- */

    gsap.fromTo(

        ".crumb",

        {

            scale: 0,

            opacity: 0

        },

        {

            scale: 1,

            opacity: 1,

            duration: 0.3,

            stagger: 0.05,

            ease: "back.out(2)"

        }

    );

}


/* -----------------------------------------
   CATEGORY CLICK
------------------------------------------ */

cravingTabs.forEach((tab) => {

    tab.addEventListener(
        "click",
        () => {

            const key =
                tab.dataset.dessert;

            const index =
                dessertOrder.indexOf(key);

            changeDessert(index);

        }
    );

});


/* -----------------------------------------
   ARROWS
------------------------------------------ */

document
    .querySelector("#nextDessert")
    .addEventListener(
        "click",
        () => {

            changeDessert(
                currentDessert + 1
            );

        }
    );


document
    .querySelector("#previousDessert")
    .addEventListener(
        "click",
        () => {

            changeDessert(
                currentDessert - 1
            );

        }
    );


/* =====================================================
   MOBILE SWIPE
===================================================== */

let touchStartX = 0;

let touchEndX = 0;


const cravingStage =
    document.querySelector(".craving-stage");


cravingStage.addEventListener(
    "touchstart",
    (event) => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    {
        passive: true
    }
);


cravingStage.addEventListener(
    "touchend",
    (event) => {

        touchEndX =
            event.changedTouches[0].screenX;


        const distance =
            touchEndX - touchStartX;


        /* minimum swipe distance */

        if (Math.abs(distance) < 50) {

            return;

        }


        if (distance < 0) {

            changeDessert(
                currentDessert + 1
            );

        } else {

            changeDessert(
                currentDessert - 1
            );

        }

    },
    {
        passive: true
    }
);


/* =====================================================
   FLOATING CRUMBS
===================================================== */

gsap.to(".crumb-one", {

    y: -15,

    x: 10,

    duration: 2,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});


gsap.to(".crumb-two", {

    y: 12,

    x: -8,

    duration: 2.4,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});


gsap.to(".crumb-three", {

    y: -10,

    x: -7,

    duration: 1.8,

    repeat: -1,

    yoyo: true,

    ease: "sine.inOut"

});


/* =====================================================
   SECTION ENTRANCE
===================================================== */

gsap.from(".craving-heading", {

    y: 60,

    opacity: 0,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".craving-section",

        start: "top 75%"

    }

});


gsap.from(".craving-tabs", {

    y: 30,

    opacity: 0,

    duration: 0.7,

    delay: 0.15,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".craving-section",

        start: "top 70%"

    }

});


gsap.from(".craving-product", {

    scale: 0.7,

    rotation: -8,

    opacity: 0,

    duration: 1,

    ease: "back.out(1.4)",

    scrollTrigger: {

        trigger: ".craving-section",

        start: "top 60%"

    }

});


gsap.from(".craving-info", {

    x: 60,

    opacity: 0,

    duration: 0.8,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".craving-section",

        start: "top 60%"

    }

});

/* =====================================================
   DESSERT REVEAL ANIMATION
===================================================== */

const revealSection =
    document.querySelector(".dessert-reveal");


if (revealSection) {


    /* -----------------------------------------
       INTRO
    ------------------------------------------ */

    gsap.from(
        ".reveal-intro > *",
        {

            y: 50,

            opacity: 0,

            stagger: 0.12,

            duration: 0.8,

            ease: "power3.out",

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "top 75%"

            }

        }
    );


    /* -----------------------------------------
       COOKIE ENTRANCE
    ------------------------------------------ */

    gsap.from(
        ".reveal-cookie",
        {

            scale: 0.65,

            rotation: -15,

            opacity: 0,

            duration: 1.2,

            ease: "back.out(1.5)",

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "top 65%"

            }

        }
    );


    /* -----------------------------------------
       INGREDIENTS
    ------------------------------------------ */

    gsap.from(
        ".ingredient",
        {

            scale: 0,

            rotation: 30,

            opacity: 0,

            stagger: 0.15,

            duration: 0.8,

            ease: "back.out(2)",

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "top 60%"

            }

        }
    );


    /* -----------------------------------------
       FLOATING INGREDIENTS
    ------------------------------------------ */

    gsap.to(
        ".ingredient-chocolate",
        {

            y: -18,

            rotation: 8,

            duration: 2.5,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"

        }
    );


    gsap.to(
        ".ingredient-cream",
        {

            y: 20,

            rotation: -7,

            duration: 3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"

        }
    );


    gsap.to(
        ".ingredient-crumble",
        {

            y: -15,

            x: 10,

            rotation: 12,

            duration: 2.2,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"

        }
    );


    /* -----------------------------------------
       COOKIE SCROLL MOVEMENT
    ------------------------------------------ */

    gsap.to(
        ".reveal-cookie",
        {

            rotation: 8,

            scale: 1.08,

            y: -30,

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "top top",

                end:
                    "bottom top",

                scrub: 1.5

            }

        }
    );


    /* -----------------------------------------
       CHOCOLATE CENTER
    ------------------------------------------ */

    gsap.to(
        ".cookie-center span",
        {

            scale: 1.35,

            opacity: 0.75,

            stagger: 0.08,

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "30% center",

                end:
                    "65% center",

                scrub: true

            }

        }
    );


    /* -----------------------------------------
       NOTE
    ------------------------------------------ */

    gsap.from(
        ".bite-note",
        {

            x: 50,

            opacity: 0,

            rotation: 5,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger:
                    revealSection,

                start:
                    "top 45%"

            }

        }
    );

}

/* =====================================================
   COOKIE TAP
===================================================== */

const revealCookie =
    document.querySelector(".reveal-cookie");


if (revealCookie) {

    revealCookie.addEventListener(
        "click",
        () => {

            const tl =
                gsap.timeline();


            tl.to(
                revealCookie,
                {

                    scale: 1.12,

                    rotation: -5,

                    duration: 0.18,

                    ease: "power2.out"

                }
            )


            .to(
                revealCookie,
                {

                    scale: 1,

                    rotation: 5,

                    duration: 0.22,

                    ease: "bounce.out"

                }
            )


            .to(
                ".cookie-center span",
                {

                    scale: 1.8,

                    opacity: 0,

                    stagger: 0.06,

                    duration: 0.25

                },
                "<"
            )


            .set(
                ".cookie-center span",
                {

                    opacity: 1,

                    scale: 1

                }

            );

        }
    );

}

/* =========================================
   DESSERT MENU FILTER
========================================= */

const menuFilters = document.querySelectorAll(".menu-filter");
const menuCards = document.querySelectorAll(".menu-card");


menuFilters.forEach(filter => {

    filter.addEventListener("click", () => {

        const category = filter.dataset.category;


        /* ACTIVE BUTTON */

        menuFilters.forEach(item => {
            item.classList.remove("active");
        });

        filter.classList.add("active");


        /* FILTER CARDS */

        menuCards.forEach(card => {

            const cardCategory = card.dataset.category;


            if (
                category === "all" ||
                cardCategory === category
            ) {

                gsap.to(card, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.35,
                    display: "block",
                    ease: "power2.out"
                });

            } else {

                gsap.to(card, {
                    opacity: 0,
                    scale: 0.92,
                    duration: 0.25,
                    display: "none",
                    ease: "power2.in"
                });

            }

        });

    });

});
/* =========================================
   MENU ENTRANCE
========================================= */

gsap.registerPlugin(ScrollTrigger);


gsap.from(".menu-header > *", {

    y: 50,
    opacity: 0,

    stagger: 0.12,

    duration: 0.9,

    ease: "power3.out",

    scrollTrigger: {
        trigger: ".dessert-menu",
        start: "top 75%",
        once: true
    }

});


gsap.from(".menu-card", {

    y: 70,
    opacity: 0,

    stagger: 0.12,

    duration: 0.8,

    ease: "power3.out",

    scrollTrigger: {
        trigger: ".menu-track",
        start: "top 80%",
        once: true
    }

});

/* =========================================
   REVIEW ANIMATION
========================================= */

gsap.from(".reviews-heading > *", {

    y: 60,
    opacity: 0,

    stagger: 0.15,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {
        trigger: ".reviews-section",
        start: "top 70%",
        once: true
    }

});


gsap.from(".review-card", {

    y: 100,
    opacity: 0,

    rotation: 0,

    stagger: 0.15,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {
        trigger: ".review-track",
        start: "top 80%",
        once: true
    }

});


gsap.from(".review-handwritten", {

    opacity: 0,
    scale: 0.7,

    duration: 0.8,

    ease: "back.out(1.7)",

    scrollTrigger: {
        trigger: ".review-handwritten",
        start: "top 85%",
        once: true
    }

});



/* =========================================
   FEED ANIMATION
========================================= */

gsap.from(".feed-heading > *", {

    y: 60,

    opacity: 0,

    stagger: .15,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".feed-section",

        start: "top 70%",

        once: true

    }

});


gsap.from(".feed-card", {

    y: 80,

    opacity: 0,

    rotation: 0,

    stagger: .12,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".feed-wall",

        start: "top 80%",

        once: true

    }

});


gsap.from(".feed-note", {

    scale: .6,

    opacity: 0,

    duration: .8,

    ease: "back.out(1.7)",

    scrollTrigger: {

        trigger: ".feed-note",

        start: "top 85%",

        once: true

    }

});

/* =========================================
   FINAL CTA ANIMATION
========================================= */

gsap.from(".final-content > *", {

    y: 70,

    opacity: 0,

    stagger: .15,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".final-section",

        start: "top 65%",

        once: true

    }

});


gsap.from(".final-dessert", {

    scale: .7,

    opacity: 0,

    rotation: -15,

    duration: 1.5,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".final-section",

        start: "top 70%",

        once: true

    }

});


gsap.to(".final-dessert", {

    y: -20,

    rotation: 3,

    duration: 2.8,

    ease: "sine.inOut",

    repeat: -1,

    yoyo: true

});

/* =========================================
   TAKE A BITE
========================================= */

const biteCookie = document.querySelector("#biteCookie");

if (biteCookie) {

    const cookieImage = biteCookie.querySelector(".cookie-main");

    const crunchSound = new Audio(
        "assets/cookie-crunch (2).mp3"
    );

    crunchSound.volume = 0.45;


    biteCookie.addEventListener("click", () => {

        /* prevent repeated clicks */
        if (biteCookie.classList.contains("is-bitten")) {
            return;
        }


        /* animation */
        biteCookie.classList.add("is-bitten");


        /* play crunch */
        crunchSound.currentTime = 0;

        crunchSound.play().catch(() => {
            /* browser may block audio */
        });


        /* swap image */
        setTimeout(() => {

            cookieImage.src =
                "assets/cookie-breaking.png";

        }, 220);


        /* change text */

        const biteNote =
            document.querySelector(".bite-note span");

        if (biteNote) {

            biteNote.textContent =
                "worth it.";

        }


        /* reset */

        setTimeout(() => {

            biteCookie.classList.remove(
                "is-bitten"
            );

            cookieImage.src =
                "assets/Cookie.png";

            if (biteNote) {

                biteNote.textContent =
                    "best eaten warm";

            }

        }, 2200);

    });

}

/* =========================================
   STORY SCROLL SEQUENCE
========================================= */

gsap.registerPlugin(ScrollTrigger);


const storyData = [

    {
        eyebrow: "THE BEGINNING",

        title: "IT STARTED",
        accent: "WITH A CRAVING.",

        description:
            "A little idea. A sweet tooth. And a corner made for both.",

        image: "assets/story-01.jpg"
    },


    {
        eyebrow: "THE FIRST CORNER",

        title: "ONE LITTLE",
        accent: "CORNER.",

        description:
            "What started small slowly became a place people came back to.",

        image: "assets/story-02.jpg"
    },


    {
        eyebrow: "THE CRAVING GREW",

        title: "THEN PEOPLE",
        accent: "KEPT COMING BACK.",

        description:
            "Warm cookies. Loaded waffles. Cheesecakes. More reasons to stay.",

        image: "assets/story-03.jpg"
    },


    {
        eyebrow: "TODAY",

        title: "MORE CORNERS.",
        accent: "MORE CRAVINGS.",

        description:
            "And the story is still being written — one dessert at a time.",

        image: "assets/story-04.jpg"
    }

];


const storyEyebrow =
    document.querySelector("#storyEyebrow");

const storyTitle =
    document.querySelector("#storyTitle");

const storyDescription =
    document.querySelector("#storyDescription");

const storyImage =
    document.querySelector("#storyImage");

const storyProgress =
    document.querySelector(".story-progress-line span");

const storyNumber =
    document.querySelector(".story-progress-number");


if (
    storyEyebrow &&
    storyTitle &&
    storyDescription &&
    storyImage
) {

    const storyTimeline = gsap.timeline({

        scrollTrigger: {

            trigger: ".story-section",

            start: "top top",

            end: "bottom bottom",

            scrub: 1

        }

    });


    storyData.forEach((story, index) => {

        const start =
            index / storyData.length;

        const end =
            (index + 1) / storyData.length;


        storyTimeline.to(
            {},
            {

                duration:
                    end - start,

                onUpdate: function () {

                    const progress =
                        this.progress();

                    const current =
                        Math.min(
                            index,
                            storyData.length - 1
                        );


                    /* text */

                    storyEyebrow.textContent =
                        storyData[current].eyebrow;


                    storyTitle.innerHTML =
                        storyData[current].title +
                        `<span>${storyData[current].accent}</span>`;


                    storyDescription.textContent =
                        storyData[current].description;


                    /* image */

                    if (
                        storyImage.dataset.current !==
                        storyData[current].image
                    ) {

                        storyImage.dataset.current =
                            storyData[current].image;


                        gsap.fromTo(
                            storyImage,
                            {
                                opacity: 0,
                                scale: 1.08
                            },
                            {
                                opacity: 1,
                                scale: 1,
                                duration: 0.6
                            }
                        );

                        storyImage.src =
                            storyData[current].image;

                    }


                    /* progress */

                    if (storyProgress) {

                        storyProgress.style.height =
                            `${((current + progress) / storyData.length) * 100}%`;

                    }


                    if (storyNumber) {

                        storyNumber.textContent =
                            `0${current + 1}`;

                    }

                }

            }

        );

    });

}

/* =====================================================
   LOCATION POSTCARDS
===================================================== */

const locationCards =
    document.querySelectorAll(".location-postcard");

if (locationCards.length) {

    locationCards.forEach((card, index) => {

        gsap.from(card, {

            y: 80,
            opacity: 0,
            rotation: index === 1 ? 4 : -3,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger: card,

                start: "top 85%",

                toggleActions:
                    "play none none reverse"

            }

        });

    });


    /* background cookie */

    const locationCookie =
        document.querySelector(
            ".locations-postcard-cookie"
        );

    if (locationCookie) {

        gsap.to(locationCookie, {

            y: -100,
            rotation: 35,

            ease: "none",

            scrollTrigger: {

                trigger:
                    ".locations-postcards",

                start: "top bottom",

                end: "bottom top",

                scrub: 2

            }

        });

    }

}
