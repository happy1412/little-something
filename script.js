/* =====================================================
   PALAK - LOVE PAGE SCRIPT
===================================================== */


/* =====================================================
   LOADING SCREEN
===================================================== */

window.addEventListener("load", () => {

    const loadingScreen =
        document.getElementById("loadingScreen");

    if (!loadingScreen) {
        return;
    }

    setTimeout(() => {
        loadingScreen.classList.add("hide");
    }, 800);

});


/* =====================================================
   MUSIC
===================================================== */

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");

const musicStatus =
    document.getElementById("musicStatus");

let musicPlaying = false;
let musicStarted = false;


/* -----------------------------------------------------
   START MUSIC
----------------------------------------------------- */

async function startMusic() {

    if (!music) {
        return false;
    }

    /*
     * Don't call play() repeatedly once music
     * has already successfully started.
     */

    if (musicStarted && !music.paused) {
        return true;
    }

    try {

        music.volume = 0.5;

        await music.play();

        musicStarted = true;
        musicPlaying = true;


        if (musicButton) {

            musicButton.classList.add(
                "playing"
            );

        }


        if (musicStatus) {

            musicStatus.textContent =
                "Music is playing ♡";

        }


        console.log(
            "🎵 Music started successfully"
        );

        return true;

    } catch (error) {

        /*
         * This is expected when Chrome/Safari
         * blocks autoplay.
         */

        console.log(
            "🎵 Browser blocked autoplay:",
            error.name
        );

        return false;

    }

}


/* =====================================================
   MUSIC - SCROLL ATTEMPT
===================================================== */

window.addEventListener(
    "scroll",
    () => {

        startMusic();

    },
    {
        passive: true
    }
);


/* =====================================================
   MUSIC - FIRST REAL USER INTERACTION
===================================================== */

/*
 * Mobile browsers usually allow audio after a
 * real touch/click interaction.
 *
 * Therefore:
 *
 * Scroll  -> attempt
 * Touch   -> reliable fallback
 * Click   -> reliable fallback
 */

async function handleUserInteraction() {

    const started =
        await startMusic();

    if (started) {

        document.removeEventListener(
            "click",
            handleUserInteraction
        );

        document.removeEventListener(
            "touchstart",
            handleUserInteraction
        );

        document.removeEventListener(
            "pointerdown",
            handleUserInteraction
        );

    }

}


document.addEventListener(
    "click",
    handleUserInteraction,
    {
        passive: true
    }
);


document.addEventListener(
    "touchstart",
    handleUserInteraction,
    {
        passive: true
    }
);


document.addEventListener(
    "pointerdown",
    handleUserInteraction,
    {
        passive: true
    }
);


/* =====================================================
   MUSIC BUTTON
===================================================== */

if (musicButton) {

    musicButton.addEventListener(
        "click",
        async (event) => {

            /*
             * Prevent document-level interaction
             * from doing another toggle.
             */

            event.stopPropagation();


            if (!music) {
                return;
            }


            /* -------------------------------
               PLAY
            ------------------------------- */

            if (!musicPlaying) {

                try {

                    music.volume = 0.5;

                    await music.play();

                    musicStarted = true;
                    musicPlaying = true;


                    musicButton.classList.add(
                        "playing"
                    );


                    if (musicStatus) {

                        musicStatus.textContent =
                            "Music is playing ♡";

                    }

                } catch (error) {

                    console.error(
                        "Music playback failed:",
                        error
                    );


                    if (musicStatus) {

                        musicStatus.textContent =
                            "Tap again to play ♡";

                    }

                }

            }

            /* -------------------------------
               PAUSE
            ------------------------------- */

            else {

                music.pause();

                musicPlaying = false;


                musicButton.classList.remove(
                    "playing"
                );


                if (musicStatus) {

                    musicStatus.textContent =
                        "Play our song";

                }

            }

        }
    );

}


/* =====================================================
   MUSIC STATE
===================================================== */

if (music) {

    music.addEventListener(
        "play",
        () => {

            musicPlaying = true;

            if (musicButton) {

                musicButton.classList.add(
                    "playing"
                );

            }

        }
    );


    music.addEventListener(
        "pause",
        () => {

            musicPlaying = false;

            if (musicButton) {

                musicButton.classList.remove(
                    "playing"
                );

            }

        }
    );


    music.addEventListener(
        "ended",
        () => {

            musicPlaying = false;

            if (musicButton) {

                musicButton.classList.remove(
                    "playing"
                );

            }

        }
    );


    music.addEventListener(
        "error",
        () => {

            console.error(
                "❌ Could not load music/song.mp3"
            );


            if (musicStatus) {

                musicStatus.textContent =
                    "Music unavailable";

            }

        }
    );

}


/* =====================================================
   ENVELOPE / LOVE LETTER
===================================================== */

const letterOverlay =
    document.getElementById(
        "letterOverlay"
    );

const envelope =
    document.getElementById(
        "envelope"
    );

const openLetterButton =
    document.getElementById(
        "openLetterButton"
    );

const closeEnvelope =
    document.getElementById(
        "closeEnvelope"
    );


/* -----------------------------------------------------
   OPEN LETTER
----------------------------------------------------- */

if (
    openLetterButton &&
    letterOverlay
) {

    openLetterButton.addEventListener(
        "click",
        () => {

            letterOverlay.classList.add(
                "active"
            );

        }
    );

}


/* -----------------------------------------------------
   ENVELOPE CLICK
----------------------------------------------------- */

if (envelope) {

    envelope.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();


            envelope.classList.toggle(
                "open"
            );


            createHeartExplosion(
                window.innerWidth / 2,
                window.innerHeight / 2,
                30
            );

        }
    );

}


/* -----------------------------------------------------
   CLOSE LETTER
----------------------------------------------------- */

if (
    closeEnvelope &&
    letterOverlay
) {

    closeEnvelope.addEventListener(
        "click",
        () => {

            letterOverlay.classList.remove(
                "active"
            );


            if (envelope) {

                envelope.classList.remove(
                    "open"
                );

            }

        }
    );

}


/* -----------------------------------------------------
   CLICK OUTSIDE LETTER
----------------------------------------------------- */

if (letterOverlay) {

    letterOverlay.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                letterOverlay
            ) {

                letterOverlay.classList.remove(
                    "active"
                );


                if (envelope) {

                    envelope.classList.remove(
                        "open"
                    );

                }

            }

        }
    );

}


/* =====================================================
   SURPRISE MODAL
===================================================== */

const surpriseButton =
    document.getElementById(
        "surpriseButton"
    );

const surpriseModal =
    document.getElementById(
        "surpriseModal"
    );

const closeSurprise =
    document.getElementById(
        "closeSurprise"
    );

const okayButton =
    document.getElementById(
        "okayButton"
    );


/* -----------------------------------------------------
   OPEN SURPRISE
----------------------------------------------------- */

if (
    surpriseButton &&
    surpriseModal
) {

    surpriseButton.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();


            surpriseModal.classList.add(
                "active"
            );


            createHeartExplosion(
                window.innerWidth / 2,
                window.innerHeight / 2,
                100
            );

        }
    );

}


/* -----------------------------------------------------
   CLOSE SURPRISE
----------------------------------------------------- */

if (
    closeSurprise &&
    surpriseModal
) {

    closeSurprise.addEventListener(
        "click",
        () => {

            surpriseModal.classList.remove(
                "active"
            );

        }
    );

}


/* -----------------------------------------------------
   OKAY BUTTON
----------------------------------------------------- */

if (
    okayButton &&
    surpriseModal
) {

    okayButton.addEventListener(
        "click",
        () => {

            surpriseModal.classList.remove(
                "active"
            );

        }
    );

}


/* -----------------------------------------------------
   CLICK OUTSIDE SURPRISE
----------------------------------------------------- */

if (surpriseModal) {

    surpriseModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                surpriseModal
            ) {

                surpriseModal.classList.remove(
                    "active"
                );

            }

        }
    );

}


/* =====================================================
   HEART PARTICLE CANVAS
===================================================== */

const canvas =
    document.getElementById(
        "heartCanvas"
    );

let ctx = null;

let particles = [];

let canvasWidth = 0;

let canvasHeight = 0;


if (canvas) {

    ctx =
        canvas.getContext("2d");

}


/* =====================================================
   CANVAS RESIZE
===================================================== */

function resizeCanvas() {

    if (!canvas || !ctx) {
        return;
    }


    const ratio =
        window.devicePixelRatio || 1;


    canvasWidth =
        window.innerWidth;

    canvasHeight =
        window.innerHeight;


    canvas.width =
        canvasWidth * ratio;

    canvas.height =
        canvasHeight * ratio;


    canvas.style.width =
        canvasWidth + "px";

    canvas.style.height =
        canvasHeight + "px";


    /*
     * Reset transform correctly.
     */

    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);


/* =====================================================
   HEART CLASS
===================================================== */

class Heart {

    constructor(
        x = Math.random() * canvasWidth,
        y = canvasHeight + 30,
        explosion = false
    ) {

        this.x = x;

        this.y = y;


        this.size =
            Math.random() * 13 + 7;


        this.speed =
            explosion
                ? -(Math.random() * 7 + 3)
                : -(Math.random() * 0.7 + 0.25);


        this.horizontal =
            explosion
                ? (Math.random() - 0.5) * 8
                : (Math.random() - 0.5) * 0.8;


        this.opacity =
            Math.random() * 0.5 + 0.15;


        this.rotation =
            Math.random() *
            Math.PI *
            2;


        this.rotationSpeed =
            (Math.random() - 0.5) * 0.03;


        this.life =
            explosion
                ? 100
                : Infinity;


        this.explosion =
            explosion;


        const colors = [
            "#ef6687",
            "#f58ca4",
            "#d94166",
            "#ffb4c5",
            "#ffffff"
        ];


        this.color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

    }


    update() {

        this.y += this.speed;

        this.x += this.horizontal;

        this.rotation +=
            this.rotationSpeed;


        if (this.explosion) {

            this.speed += 0.08;

            this.life--;


            this.opacity =
                Math.max(
                    0,
                    this.life / 100
                );

        }

    }


    draw() {

        if (!ctx) {
            return;
        }


        ctx.save();


        ctx.translate(
            this.x,
            this.y
        );


        ctx.rotate(
            this.rotation
        );


        ctx.globalAlpha =
            this.opacity;


        ctx.fillStyle =
            this.color;


        ctx.beginPath();


        const s =
            this.size;


        /*
         * Heart shape
         */

        ctx.moveTo(
            0,
            s * 0.35
        );


        ctx.bezierCurveTo(
            -s * 1.3,
            -s * 0.35,
            -s * 0.55,
            -s,
            0,
            -s * 0.35
        );


        ctx.bezierCurveTo(
            s * 0.55,
            -s,
            s * 1.3,
            -s * 0.35,
            0,
            s * 0.35
        );


        ctx.fill();


        ctx.restore();

    }

}


/* =====================================================
   INITIAL HEARTS
===================================================== */

if (canvas) {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        particles.push(
            new Heart(
                Math.random() *
                    canvasWidth,

                Math.random() *
                    canvasHeight
            )
        );

    }

}


/* =====================================================
   HEART ANIMATION
===================================================== */

function animateHearts() {

    if (!ctx) {
        return;
    }


    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );


    for (
        let i = particles.length - 1;
        i >= 0;
        i--
    ) {

        const particle =
            particles[i];


        particle.update();

        particle.draw();


        /*
         * Remove exploded hearts.
         */

        if (
            particle.explosion &&
            particle.life <= 0
        ) {

            particles.splice(
                i,
                1
            );

            continue;

        }


        /*
         * Respawn normal floating hearts.
         */

        if (
            !particle.explosion &&
            particle.y < -30
        ) {

            particles[i] =
                new Heart(
                    Math.random() *
                        canvasWidth,

                    canvasHeight + 30
                );

        }

    }


    requestAnimationFrame(
        animateHearts
    );

}


if (canvas) {

    animateHearts();

}


/* =====================================================
   HEART EXPLOSION
===================================================== */

function createHeartExplosion(
    x = canvasWidth / 2,
    y = canvasHeight / 2,
    count = 80
) {

    if (!canvas) {
        return;
    }


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const heart =
            new Heart(
                x,
                y,
                true
            );


        heart.horizontal =
            (Math.random() - 0.5) * 12;


        heart.speed =
            -(Math.random() * 10 + 4);


        heart.size =
            Math.random() * 18 + 8;


        particles.push(
            heart
        );

    }

}


/* =====================================================
   CLICK ANYWHERE → SMALL HEART BURST
===================================================== */

document.addEventListener(
    "click",
    (event) => {

        const ignored =
            event.target.closest(
                "button, a, input"
            );


        if (ignored) {
            return;
        }


        createHeartExplosion(
            event.clientX,
            event.clientY,
            5
        );

    }
);


/* =====================================================
   CURSOR SPARKLES
===================================================== */

let lastSparkle = 0;


document.addEventListener(
    "mousemove",
    (event) => {

        const now =
            Date.now();


        /*
         * Prevent too many DOM elements.
         */

        if (
            now - lastSparkle <
            80
        ) {

            return;

        }


        lastSparkle =
            now;


        const sparkle =
            document.createElement(
                "div"
            );


        sparkle.innerHTML =
            "✦";


        sparkle.style.position =
            "fixed";


        sparkle.style.left =
            event.clientX + "px";


        sparkle.style.top =
            event.clientY + "px";


        sparkle.style.pointerEvents =
            "none";


        sparkle.style.zIndex =
            "9999";


        sparkle.style.color =
            "#e85b7c";


        sparkle.style.fontSize =
            "10px";


        sparkle.style.transform =
            "translate(-50%, -50%)";


        document.body.appendChild(
            sparkle
        );


        const animation =
            sparkle.animate(
                [
                    {
                        opacity: 0.8,

                        transform:
                            "translate(-50%, -50%) scale(1)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%, -100px) scale(0)"
                    }
                ],
                {
                    duration: 700,

                    easing: "ease-out"
                }
            );


        animation.onfinish =
            () => {

                sparkle.remove();

            };

    }
);


/* =====================================================
   POLAROID INTERACTION
===================================================== */

const polaroids =
    document.querySelectorAll(
        ".polaroid"
    );


polaroids.forEach(
    (card) => {

        card.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();


                card.classList.toggle(
                    "selected"
                );


                createHeartExplosion(
                    event.clientX,
                    event.clientY,
                    20
                );

            }
        );

    }
);


/* =====================================================
   IMAGE ERROR HANDLING
===================================================== */

const images =
    document.querySelectorAll(
        ".polaroid img"
    );


images.forEach(
    (image) => {

        image.addEventListener(
            "error",
            () => {

                console.error(
                    "❌ Failed to load image:",
                    image.src
                );

                image.style.opacity =
                    "0.25";

            }
        );


        image.addEventListener(
            "load",
            () => {

                console.log(
                    "❤️ Image loaded:",
                    image.src
                );

            }
        );

    }
);


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key !== "Escape"
        ) {

            return;

        }


        if (letterOverlay) {

            letterOverlay.classList.remove(
                "active"
            );

        }


        if (envelope) {

            envelope.classList.remove(
                "open"
            );

        }


        if (surpriseModal) {

            surpriseModal.classList.remove(
                "active"
            );

        }

    }
);


/* =====================================================
   PAGE READY
===================================================== */

console.log(
    "❤️ PALAK love page loaded successfully"
);